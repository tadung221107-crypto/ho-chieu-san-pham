/**
 * Bộ tạo mã QR thuần JavaScript (ISO/IEC 18004, Byte mode, ECC mức M, Version 1–10).
 * Không phụ thuộc thư viện ngoài; hỗ trợ URL dài tối đa 213 byte UTF-8.
 */

const VERSION_SPECS = [
  null,
  { size: 21, totalBytes: 26, align: [], blocks: [[1, 16, 10]] },
  { size: 25, totalBytes: 44, align: [6, 18], blocks: [[1, 28, 16]] },
  { size: 29, totalBytes: 70, align: [6, 22], blocks: [[1, 44, 26]] },
  { size: 33, totalBytes: 100, align: [6, 26], blocks: [[2, 32, 18]] },
  { size: 37, totalBytes: 134, align: [6, 30], blocks: [[2, 43, 24]] },
  { size: 41, totalBytes: 172, align: [6, 34], blocks: [[4, 27, 16]] },
  { size: 45, totalBytes: 196, align: [6, 22, 38], blocks: [[4, 31, 18]] },
  { size: 49, totalBytes: 242, align: [6, 24, 42], blocks: [[2, 38, 22], [2, 39, 22]] },
  { size: 53, totalBytes: 292, align: [6, 26, 46], blocks: [[3, 36, 22], [2, 37, 22]] },
  { size: 57, totalBytes: 346, align: [6, 28, 50], blocks: [[4, 43, 26], [1, 44, 26]] }
];

// Bảng GF(256) với đa thức nguyên thủy 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    for (let j = 0; j < ecLen - 1; j++) {
      rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
    }
    rem[ecLen - 1] = gfMul(gen[ecLen], factor);
  }
  return rem;
}

function totalDataBytes(spec) {
  return spec.blocks.reduce((sum, [count, dataLen]) => sum + count * dataLen, 0);
}

function chooseVersion(byteLength) {
  for (let v = 1; v < VERSION_SPECS.length; v++) {
    const spec = VERSION_SPECS[v];
    const dataCap = totalDataBytes(spec);
    const countBits = v <= 9 ? 8 : 16;
    const maxBytes = Math.floor((dataCap * 8 - 4 - countBits) / 8);
    if (byteLength <= maxBytes) return v;
  }
  throw new Error('URL quá dài để tạo mã QR (vượt quá 213 byte).');
}

function encodeDataCodewords(bytes, version) {
  const spec = VERSION_SPECS[version];
  const dataCap = totalDataBytes(spec);
  const bits = [];

  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  // Byte mode (0100)
  pushBits(0b0100, 4);
  pushBits(bytes.length, version <= 9 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);

  // Terminator (tối đa 4 bit 0)
  const capBits = dataCap * 8;
  const termLen = Math.min(4, capBits - bits.length);
  pushBits(0, termLen);

  // Đệm cho tròn byte
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }

  // Đệm byte chuẩn 0xEC, 0x11
  let toggle = true;
  while (codewords.length < dataCap) {
    codewords.push(toggle ? 0xec : 0x11);
    toggle = !toggle;
  }

  // Tách block, tạo mã sửa lỗi RS và trộn (interleave)
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;

  for (const [count, dataLen, ecLen] of spec.blocks) {
    for (let i = 0; i < count; i++) {
      const slice = codewords.slice(offset, offset + dataLen);
      offset += dataLen;
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecLen));
    }
  }

  const finalCodewords = [];
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) finalCodewords.push(block[i]);
    }
  }
  const maxEcLen = Math.max(...ecBlocks.map((b) => b.length));
  for (let i = 0; i < maxEcLen; i++) {
    for (const block of ecBlocks) {
      if (i < block.length) finalCodewords.push(block[i]);
    }
  }

  return finalCodewords;
}

function computeFormatBits(mask) {
  // ECC mức M = 00
  const data = (0b00 << 3) | mask;
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function computeVersionBits(version) {
  let rem = version << 12;
  for (let i = 17; i >= 12; i--) {
    if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12);
  }
  return (version << 12) | rem;
}

function buildBaseMatrix(version) {
  const spec = VERSION_SPECS[version];
  const size = spec.size;
  const modules = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    modules[r][c] = dark ? 1 : 0;
    isFunc[r][c] = 1;
  };

  // 3 góc định vị (Finder patterns + separator)
  const placeFinder = (top, left) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const inBorder = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark =
          inBorder &&
          (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setFunc(top + r, left + c, dark);
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Đường định thời (Timing patterns)
  for (let i = 8; i < size - 8; i++) {
    const dark = i % 2 === 0;
    setFunc(6, i, dark);
    setFunc(i, 6, dark);
  }

  // Ô căn chỉnh (Alignment patterns)
  const coords = spec.align;
  for (let i = 0; i < coords.length; i++) {
    for (let j = 0; j < coords.length; j++) {
      if (
        (i === 0 && j === 0) ||
        (i === 0 && j === coords.length - 1) ||
        (i === coords.length - 1 && j === 0)
      ) {
        continue;
      }
      const cr = coords[i];
      const cc = coords[j];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(cr + dr, cc + dc, dist !== 1);
        }
      }
    }
  }

  // Điểm tối cố định (Dark module) & vùng giữ chỗ cho Format Info
  setFunc(size - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) setFunc(8, i, false);
    if (!isFunc[i][8]) setFunc(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
    if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
  }

  // Thông tin Version (từ Version 7 trở lên)
  if (version >= 7) {
    const vBits = computeVersionBits(version);
    for (let i = 0; i < 18; i++) {
      const dark = ((vBits >> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(a, b, dark);
      setFunc(b, a, dark);
    }
  }

  return { size, modules, isFunc };
}

function placeDataBits(modules, isFunc, codewords) {
  const size = modules.length;
  let bitIndex = 0;
  const totalBits = codewords.length * 8;
  let upward = true;

  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (isFunc[r][c]) continue;
        let bit = 0;
        if (bitIndex < totalBits) {
          const cw = codewords[bitIndex >> 3];
          bit = (cw >> (7 - (bitIndex & 7))) & 1;
          bitIndex++;
        }
        modules[r][c] = bit;
      }
    }
    upward = !upward;
  }
}

function maskCondition(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function applyFormatBits(modules, mask) {
  const size = modules.length;
  const bits = computeFormatBits(mask);

  for (let k = 0; k < 15; k++) {
    const bit = (bits >> (14 - k)) & 1;

    // Bản sao 1 (quanh góc trên-trái)
    if (k < 6) modules[8][k] = bit;
    else if (k === 6) modules[8][7] = bit;
    else if (k === 7) modules[8][8] = bit;
    else if (k === 8) modules[7][8] = bit;
    else modules[14 - k][8] = bit;

    // Bản sao 2 (góc dưới-trái và trên-phải)
    if (k < 7) modules[size - 1 - k][8] = bit;
    else modules[8][size - 15 + k] = bit;
  }
}

function penaltyScore(modules) {
  const size = modules.length;
  let score = 0;

  // Luật 1: chuỗi cùng màu >= 5 theo hàng & cột
  for (let r = 0; r < size; r++) {
    let runRow = 1;
    let runCol = 1;
    for (let c = 1; c < size; c++) {
      if (modules[r][c] === modules[r][c - 1]) {
        runRow++;
      } else {
        if (runRow >= 5) score += 3 + (runRow - 5);
        runRow = 1;
      }
      if (modules[c][r] === modules[c - 1][r]) {
        runCol++;
      } else {
        if (runCol >= 5) score += 3 + (runCol - 5);
        runCol = 1;
      }
    }
    if (runRow >= 5) score += 3 + (runRow - 5);
    if (runCol >= 5) score += 3 + (runCol - 5);
  }

  // Luật 2: khối 2x2 cùng màu
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        score += 3;
      }
    }
  }

  // Luật 3: mẫu giống finder (1:1:3:1:1 với 4 ô trắng một bên)
  const matchesPattern = (arr, start) => {
    const p1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    const p2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    let m1 = true;
    let m2 = true;
    for (let i = 0; i < 11; i++) {
      if (arr[start + i] !== p1[i]) m1 = false;
      if (arr[start + i] !== p2[i]) m2 = false;
    }
    return m1 || m2;
  };
  for (let r = 0; r < size; r++) {
    const colArr = new Uint8Array(size);
    for (let c = 0; c < size; c++) colArr[c] = modules[c][r];
    for (let i = 0; i <= size - 11; i++) {
      if (matchesPattern(modules[r], i)) score += 40;
      if (matchesPattern(colArr, i)) score += 40;
    }
  }

  // Luật 4: cân bằng tỷ lệ ô tối / sáng
  let darkCount = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) darkCount += modules[r][c];
  }
  const percent = (darkCount * 100) / (size * size);
  const k = Math.floor(Math.abs(percent - 50) / 5);
  score += k * 10;

  return score;
}

export function generateQrMatrix(text) {
  const bytes = new TextEncoder().encode(text);
  const version = chooseVersion(bytes.length);
  const codewords = encodeDataCodewords(bytes, version);
  const base = buildBaseMatrix(version);
  placeDataBits(base.modules, base.isFunc, codewords);

  let bestMatrix = null;
  let bestScore = Infinity;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = base.modules.map((row) => new Uint8Array(row));
    for (let r = 0; r < base.size; r++) {
      for (let c = 0; c < base.size; c++) {
        if (!base.isFunc[r][c] && maskCondition(mask, r, c)) {
          candidate[r][c] ^= 1;
        }
      }
    }
    applyFormatBits(candidate, mask);
    const score = penaltyScore(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMatrix = candidate;
    }
  }

  return bestMatrix;
}

export function generateQrSvg(text, options = {}) {
  const quietZone = options.quietZone ?? 4;
  const darkColor = options.darkColor ?? '#18201C';
  const lightColor = options.lightColor ?? '#FFFFFF';
  const matrix = generateQrMatrix(text);
  const size = matrix.length;
  const total = size + quietZone * 2;

  const paths = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) {
        paths.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`);
      }
    }
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" ` +
    `shape-rendering="crispEdges" role="img" aria-label="Mã QR hộ chiếu số sản phẩm">` +
    `<rect width="${total}" height="${total}" fill="${lightColor}"/>` +
    `<path d="${paths.join('')}" fill="${darkColor}"/>` +
    `</svg>`
  );
}
