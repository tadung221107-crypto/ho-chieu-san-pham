/**
 * Dữ liệu Hộ chiếu số sản phẩm (Digital Product Passport).
 * Khi bạn có hình ảnh và thông tin thật, chỉ cần cập nhật tệp này
 * và đặt ảnh vào thư mục assets/images/.
 */

export const siteConfig = {
  brandName: 'Tên thương hiệu của bạn',
  passportSystemName: 'Hộ chiếu số sản phẩm',
  /** Đổi thành false sau khi bạn đã thay toàn bộ dữ liệu mẫu bằng thông tin thật */
  showDemoBanner: true,
  demoBannerText:
    'Đây là thông tin và khung ảnh mẫu. Bạn có thể gửi ảnh cùng chi tiết sản phẩm để thay vào đây bất cứ lúc nào.',
  /** Địa chỉ GitHub Pages công khai dùng để tạo mã QR cho thiết bị khác quét */
  publicBaseUrl: 'https://tadung221107-crypto.github.io/ho-chieu-san-pham/'
};

export const products = [
  {
    id: 'DPP-VN-2026-0001',
    status: {
      verified: true,
      label: 'Sản phẩm chính hãng · Đã xác thực',
      verifiedDate: '12/12/2026'
    },
    name: 'Tên sản phẩm mẫu',
    subtitle: 'Mô tả ngắn gọn điểm nổi bật hoặc dòng sản phẩm của bạn (1–2 câu dễ hiểu cho người quét mã QR).',
    category: 'Nhóm sản phẩm',
    summary:
      'Đoạn giới thiệu ngắn về sản phẩm: công dụng chính, giá trị cốt lõi, nguồn nguyên liệu và cam kết minh bạch thông tin từ đơn vị sản xuất đến tay người tiêu dùng.',
    quickFacts: [
      { label: 'Mã hộ chiếu', value: 'DPP-VN-2026-0001', mono: true },
      { label: 'Số lô sản xuất', value: 'LO-2026-01', mono: true },
      { label: 'Xuất xứ', value: 'Việt Nam' },
      { label: 'Ngày sản xuất', value: '01/12/2026' },
      { label: 'Hạn sử dụng / Bảo hành', value: '12 tháng' },
      { label: 'Quy cách', value: 'Đang cập nhật' }
    ],
    gallery: [
      {
        src: './assets/images/placeholder-main.svg',
        alt: 'Ảnh chính của sản phẩm (khung chờ thay ảnh thật)',
        caption: 'Ảnh chính sản phẩm — thay bằng tệp ảnh thật trong assets/images/'
      },
      {
        src: './assets/images/placeholder-detail.svg',
        alt: 'Ảnh cận cảnh chi tiết sản phẩm (khung chờ thay ảnh thật)',
        caption: 'Ảnh cận cảnh kết cấu, tem nhãn hoặc chất liệu sản phẩm'
      },
      {
        src: './assets/images/placeholder-packaging.svg',
        alt: 'Ảnh bao bì và vị trí mã QR (khung chờ thay ảnh thật)',
        caption: 'Ảnh bao bì nguyên vẹn và vị trí in mã QR truy xuất'
      }
    ],
    specifications: [
      { label: 'Tên thương mại', value: 'Tên sản phẩm mẫu' },
      { label: 'Mã SKU / GTIN', value: '893-XXXX-XXXXXX' },
      { label: 'Khối lượng / Kích thước', value: 'Đang cập nhật' },
      { label: 'Đơn vị sản xuất', value: 'Tên cơ sở / doanh nghiệp của bạn' },
      { label: 'Địa điểm sản xuất', value: 'Tỉnh / Thành phố, Việt Nam' },
      { label: 'Tiêu chuẩn áp dụng', value: 'TCCS / ISO (cập nhật theo thực tế)' }
    ],
    materials: {
      intro: 'Bảng minh bạch thành phần hoặc vật liệu chính cấu thành sản phẩm và nguồn gốc cung ứng.',
      items: [
        {
          name: 'Thành phần / Vật liệu chính',
          percent: 70,
          origin: 'Nguồn cung nội địa (cập nhật tên vùng)',
          note: 'Mô tả ngắn về đặc tính hoặc chứng nhận an toàn của nguyên liệu.'
        },
        {
          name: 'Thành phần / Vật liệu phụ trợ',
          percent: 22,
          origin: 'Nguồn cung đạt chuẩn',
          note: 'Vai trò trong công thức hoặc cấu tạo sản phẩm.'
        },
        {
          name: 'Bao bì bảo vệ sản phẩm',
          percent: 8,
          origin: 'Vật liệu có thể tái chế',
          note: 'Thiết kế giảm thiểu rác thải nhựa dùng một lần.'
        }
      ],
      safetyNote: 'Lưu ý an toàn / dị ứng (nếu có): cập nhật theo đặc thù sản phẩm của bạn.'
    },
    journey: [
      {
        date: '15/11/2026',
        stage: 'Tuyển chọn nguyên liệu',
        location: 'Vùng nguyên liệu / Nhà cung cấp',
        detail: 'Kiểm tra chất lượng đầu vào, ghi nhận mã lô nguyên liệu trước khi đưa vào sản xuất.'
      },
      {
        date: '25/11/2026',
        stage: 'Sản xuất & Gia công',
        location: 'Cơ sở sản xuất chính',
        detail: 'Thực hiện theo quy trình chuẩn hóa và lưu nhật ký sản xuất cho từng lô hàng.'
      },
      {
        date: '30/11/2026',
        stage: 'Kiểm định chất lượng',
        location: 'Bộ phận QC / Đơn vị kiểm nghiệm',
        detail: 'Đánh giá cảm quan, thông số kỹ thuật và các chỉ tiêu an toàn trước khi xuất xưởng.'
      },
      {
        date: '01/12/2026',
        stage: 'Đóng gói & Phát hành hộ chiếu số',
        location: 'Xưởng đóng gói',
        detail: 'Gắn mã QR định danh lên từng sản phẩm để người dùng tra cứu minh bạch.'
      }
    ],
    certificates: [
      {
        title: 'Giấy chứng nhận chất lượng / An toàn',
        issuer: 'Đơn vị cấp chứng nhận',
        code: 'CN-2026-XXXX',
        validUntil: '12/2028',
        image: './assets/images/placeholder-certificate.svg',
        note: 'Thay bằng ảnh chụp hoặc bản scan chứng nhận thực tế.'
      },
      {
        title: 'Phiếu kết quả kiểm nghiệm lô hàng',
        issuer: 'Trung tâm kiểm nghiệm',
        code: 'KN-2026-XXXX',
        validUntil: 'Theo lô LO-2026-01',
        image: './assets/images/placeholder-certificate.svg',
        note: 'Giúp người tiêu dùng yên tâm kiểm chứng minh bạch.'
      }
    ],
    careAndSustainability: {
      usage: [
        'Hướng dẫn sử dụng bước 1 (sẽ cập nhật theo đúng sản phẩm của bạn).',
        'Hướng dẫn sử dụng bước 2 để đạt hiệu quả tối ưu và bền lâu.'
      ],
      storage: [
        'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.',
        'Đóng kín bao bì sau khi sử dụng (hoặc hướng dẫn vệ sinh/bảo dưỡng phù hợp).'
      ],
      recycling: [
        'Tách riêng phần vỏ hộp giấy và bao bì nhựa/thủy tinh trước khi bỏ vào thùng phân loại.',
        'Khuyến khích tái sử dụng bao bì hoặc mang đến điểm thu gom tái chế tại địa phương.'
      ]
    },
    contact: {
      company: 'Tên đơn vị sản xuất / phân phối của bạn',
      address: 'Địa chỉ cơ sở hoặc văn phòng của bạn',
      hotline: '0900 000 000',
      email: 'lienhe@tenmiencuaban.vn',
      website: 'https://tenmiencuaban.vn',
      supportNote: 'Nếu cần xác minh sản phẩm hoặc phản hồi chất lượng, vui lòng liên hệ kèm mã hộ chiếu ở trên.'
    }
  }
];
