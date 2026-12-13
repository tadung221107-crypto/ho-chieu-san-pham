import { siteConfig, products } from '../../data/products.js';
import { generateQrSvg } from './qr.js';

const $ = (selector, parent = document) => parent.querySelector(selector);

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getRequestedProductId() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id')?.trim() || '';
}

function resolveProduct() {
  const requestedId = getRequestedProductId();
  if (!requestedId) {
    return { product: products[0], notFoundId: null };
  }
  const found = products.find(
    (item) => item.id.toLowerCase() === requestedId.toLowerCase()
  );
  if (!found) {
    return { product: null, notFoundId: requestedId };
  }
  return { product: found, notFoundId: null };
}

function buildPassportUrl(productId, customBase = '') {
  const trimmedBase = customBase.trim();
  if (trimmedBase) {
    try {
      const url = new URL(trimmedBase);
      url.searchParams.set('id', productId);
      return url.toString();
    } catch {
      return trimmedBase;
    }
  }
  const url = new URL(window.location.href);
  url.searchParams.set('id', productId);
  url.hash = '';
  return url.toString();
}

function renderNotFound(notFoundId) {
  const main = $('#passport-app');
  main.innerHTML = `
    <section class="not-found" aria-labelledby="not-found-title">
      <p class="not-found__code">Mã tra cứu: <code>${escapeHtml(notFoundId)}</code></p>
      <h1 id="not-found-title">Không tìm thấy hộ chiếu sản phẩm</h1>
      <p>Mã QR này không khớp với dữ liệu sản phẩm hiện có. Vui lòng kiểm tra lại tem QR trên bao bì hoặc xem hộ chiếu sản phẩm bên dưới.</p>
      <a class="btn btn--primary" href="./">Xem hộ chiếu sản phẩm mặc định</a>
    </section>
  `;
}

function renderGallery(product) {
  const images = product.gallery || [];
  const mainImg = images[0];
  if (!mainImg) return '';

  const thumbs = images
    .map(
      (img, index) => `
      <button
        type="button"
        class="gallery__thumb${index === 0 ? ' is-active' : ''}"
        data-gallery-index="${index}"
        aria-label="Xem ảnh ${index + 1}: ${escapeHtml(img.alt)}"
        aria-pressed="${index === 0 ? 'true' : 'false'}"
      >
        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
      </button>
    `
    )
    .join('');

  return `
    <div class="gallery" aria-label="Hình ảnh sản phẩm">
      <figure class="gallery__stage">
        <button type="button" class="gallery__zoom-trigger" id="gallery-zoom-btn" aria-label="Phóng to hình ảnh sản phẩm">
          <img
            id="gallery-main-image"
            src="${escapeHtml(mainImg.src)}"
            alt="${escapeHtml(mainImg.alt)}"
          />
        </button>
        <figcaption id="gallery-caption" class="gallery__caption">${escapeHtml(mainImg.caption || '')}</figcaption>
      </figure>
      ${images.length > 1 ? `<div class="gallery__thumbs" role="group" aria-label="Chọn ảnh sản phẩm">${thumbs}</div>` : ''}
    </div>
  `;
}

function renderProduct(product) {
  document.title = `${product.name} · ${siteConfig.brandName} — ${siteConfig.passportSystemName}`;

  const brandEl = $('#brand-name');
  if (brandEl) brandEl.textContent = siteConfig.brandName;

  const demoBar = $('#demo-banner');
  if (demoBar) {
    if (siteConfig.showDemoBanner && siteConfig.demoBannerText) {
      demoBar.hidden = false;
      $('#demo-banner-text').textContent = siteConfig.demoBannerText;
    } else {
      demoBar.hidden = true;
    }
  }

  const quickFactsHtml = (product.quickFacts || [])
    .map(
      (fact) => `
      <div class="fact-item">
        <dt class="fact-item__label">${escapeHtml(fact.label)}</dt>
        <dd class="fact-item__value${fact.mono ? ' is-mono' : ''}">${escapeHtml(fact.value)}</dd>
      </div>
    `
    )
    .join('');

  const specsHtml = (product.specifications || [])
    .map(
      (spec) => `
      <tr>
        <th scope="row">${escapeHtml(spec.label)}</th>
        <td>${escapeHtml(spec.value)}</td>
      </tr>
    `
    )
    .join('');

  const materialsHtml = (product.materials?.items || [])
    .map(
      (item) => `
      <li class="material-item">
        <div class="material-item__head">
          <span class="material-item__name">${escapeHtml(item.name)}</span>
          <span class="material-item__percent">${Number(item.percent) || 0}%</span>
        </div>
        <div class="material-item__bar" aria-hidden="true">
          <span style="width: ${Math.max(0, Math.min(100, Number(item.percent) || 0))}%"></span>
        </div>
        ${item.origin ? `<p class="material-item__meta">Nguồn gốc: ${escapeHtml(item.origin)}</p>` : ''}
        ${item.note ? `<p class="material-item__note">${escapeHtml(item.note)}</p>` : ''}
      </li>
    `
    )
    .join('');

  const hasJourney = Array.isArray(product.journey) && product.journey.length > 0;
  const journeyHtml = hasJourney
    ? product.journey
        .map(
          (step) => `
      <li class="timeline__item">
        <div class="timeline__marker" aria-hidden="true"></div>
        <div class="timeline__body">
          <div class="timeline__meta">
            <time class="timeline__date">${escapeHtml(step.date)}</time>
            <span class="timeline__dot" aria-hidden="true">·</span>
            <span class="timeline__location">${escapeHtml(step.location)}</span>
          </div>
          <h3 class="timeline__stage">${escapeHtml(step.stage)}</h3>
          <p class="timeline__detail">${escapeHtml(step.detail)}</p>
        </div>
      </li>
    `
        )
        .join('')
    : '';

  const hasCertCards = Array.isArray(product.certificates) && product.certificates.length > 0;
  const hasCertSection = hasCertCards || Boolean(product.certificatesNotice);
  const certificatesHtml = hasCertCards
    ? product.certificates
        .map(
          (cert) => `
      <article class="cert-card">
        <button
          type="button"
          class="cert-card__preview"
          data-lightbox-src="${escapeHtml(cert.image)}"
          data-lightbox-caption="${escapeHtml(`${cert.title} — ${cert.issuer} (${cert.code})`)}"
          aria-label="Xem lớn ${escapeHtml(cert.title)}"
        >
          <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" loading="lazy" />
        </button>
        <div class="cert-card__content">
          <h3 class="cert-card__title">${escapeHtml(cert.title)}</h3>
          <dl class="cert-card__meta">
            <div><dt>Đơn vị cấp</dt><dd>${escapeHtml(cert.issuer)}</dd></div>
            <div><dt>Mã chứng nhận</dt><dd class="is-mono">${escapeHtml(cert.code)}</dd></div>
            <div><dt>Hiệu lực</dt><dd>${escapeHtml(cert.validUntil)}</dd></div>
          </dl>
          ${cert.note ? `<p class="cert-card__note">${escapeHtml(cert.note)}</p>` : ''}
        </div>
      </article>
    `
        )
        .join('')
    : '';

  const care = product.careAndSustainability;
  const hasCare =
    care &&
    ((care.usage && care.usage.length) ||
      (care.storage && care.storage.length) ||
      (care.recycling && care.recycling.length));

  const renderBulletList = (items = []) =>
    `<ul class="care-list">${items.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`;

  const navItems = [
    { href: '#tong-quan', label: 'Tổng quan' },
    { href: '#thanh-phan', label: 'Thành phần' },
    ...(hasJourney ? [{ href: '#hanh-trinh', label: 'Hành trình' }] : []),
    ...(hasCertSection ? [{ href: '#chung-nhan', label: 'Chứng nhận' }] : []),
    ...(hasCare ? [{ href: '#su-dung', label: 'Sử dụng & Tái chế' }] : []),
    { href: '#lien-he', label: 'Liên hệ' }
  ];

  const navHtml = navItems
    .map((item) => `<a href="${item.href}">${escapeHtml(item.label)}</a>`)
    .join('');

  const contactRows = [];
  if (product.contact?.company) {
    contactRows.push(`
      <div>
        <dt>Đơn vị phát hành</dt>
        <dd>${escapeHtml(product.contact.company)}</dd>
      </div>
    `);
  }
  if (product.contact?.address) {
    contactRows.push(`
      <div>
        <dt>Địa chỉ</dt>
        <dd>${escapeHtml(product.contact.address)}</dd>
      </div>
    `);
  }
  if (product.contact?.hotline) {
    contactRows.push(`
      <div>
        <dt>Hotline</dt>
        <dd><a href="tel:${escapeHtml(product.contact.hotline.replaceAll(/\s+/g, ''))}">${escapeHtml(product.contact.hotline)}</a></dd>
      </div>
    `);
  }
  if (product.contact?.email) {
    contactRows.push(`
      <div>
        <dt>Email</dt>
        <dd><a href="mailto:${escapeHtml(product.contact.email)}">${escapeHtml(product.contact.email)}</a></dd>
      </div>
    `);
  }
  if (product.contact?.website) {
    contactRows.push(`
      <div>
        <dt>Website</dt>
        <dd><a href="${escapeHtml(product.contact.website)}" target="_blank" rel="noopener noreferrer">${escapeHtml(product.contact.website)}</a></dd>
      </div>
    `);
  }

  const main = $('#passport-app');
  main.innerHTML = `
    <div class="passport-layout">
      <aside class="passport-summary" aria-label="Thông tin nhận diện sản phẩm">
        <div class="passport-seal">
          <span class="passport-seal__badge${product.status?.verified ? ' is-verified' : ''}">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 1.8l2.2 1.7 2.8-.2 1.1 2.6 2.3 1.6-.6 2.7 1.3 2.5-2.1 1.8-.3 2.8-2.7.5-1.9 2-2.1-1.7-2.8.2-1.1-2.6-2.3-1.6.6-2.7-1.3-2.5 2.1-1.8.3-2.8 2.7-.5L10 1.8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M6.8 10.2l2.2 2.2 4.3-4.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>${escapeHtml(product.status?.label || 'Hộ chiếu số sản phẩm')}</span>
          </span>
          <span class="passport-seal__date">Cập nhật ${escapeHtml(product.status?.verifiedDate || '')}</span>
        </div>

        ${renderGallery(product)}

        <div class="passport-identity">
          <p class="passport-identity__category">${escapeHtml(product.category)}</p>
          <h1 class="passport-identity__title">${escapeHtml(product.name)}</h1>
          <p class="passport-identity__subtitle">${escapeHtml(product.subtitle)}</p>

          <dl class="facts-grid">
            ${quickFactsHtml}
          </dl>

          <div class="passport-actions">
            <button type="button" class="btn btn--primary" id="open-qr-inline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8"/>
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8"/>
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8"/>
                <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span>Mã QR của sản phẩm</span>
            </button>
            <button type="button" class="btn btn--secondary" id="copy-passport-link">
              Sao chép liên kết
            </button>
          </div>
          <p class="action-feedback" id="copy-feedback" role="status" aria-live="polite"></p>
        </div>
      </aside>

      <div class="passport-details">
        <nav class="section-nav" aria-label="Điều hướng nhanh các mục hộ chiếu">
          ${navHtml}
        </nav>

        <section class="passport-section" id="tong-quan" aria-labelledby="heading-tong-quan">
          <h2 id="heading-tong-quan">Tổng quan &amp; Thông số sản phẩm</h2>
          <p class="section-lead">${escapeHtml(product.summary)}</p>
          <div class="table-wrap">
            <table class="spec-table">
              <tbody>${specsHtml}</tbody>
            </table>
          </div>
        </section>

        <section class="passport-section" id="thanh-phan" aria-labelledby="heading-thanh-phan">
          <h2 id="heading-thanh-phan">Thành phần &amp; Minh bạch vật liệu</h2>
          <p class="section-lead">${escapeHtml(product.materials?.intro || '')}</p>
          <ul class="material-list">${materialsHtml}</ul>
          ${
            product.materials?.safetyNote
              ? `<p class="callout-note">${escapeHtml(product.materials.safetyNote)}</p>`
              : ''
          }
        </section>

        ${
          hasJourney
            ? `
        <section class="passport-section" id="hanh-trinh" aria-labelledby="heading-hanh-trinh">
          <h2 id="heading-hanh-trinh">Hành trình truy xuất nguồn gốc</h2>
          <p class="section-lead">Các mốc sản xuất, kiểm định và phát hành mã định danh của lô hàng này.</p>
          <ol class="timeline">${journeyHtml}</ol>
        </section>`
            : ''
        }

        ${
          hasCertSection
            ? `
        <section class="passport-section" id="chung-nhan" aria-labelledby="heading-chung-nhan">
          <h2 id="heading-chung-nhan">Chứng nhận &amp; Kiểm định</h2>
          ${
            hasCertCards
              ? `<p class="section-lead">Bấm vào từng ảnh chứng nhận để xem rõ chi tiết khi cần đối chiếu.</p>
                 <div class="cert-grid">${certificatesHtml}</div>`
              : `<div class="pending-notice">${escapeHtml(product.certificatesNotice)}</div>`
          }
        </section>`
            : ''
        }

        ${
          hasCare
            ? `
        <section class="passport-section" id="su-dung" aria-labelledby="heading-su-dung">
          <h2 id="heading-su-dung">Hướng dẫn sử dụng, bảo quản &amp; tái chế</h2>
          <div class="care-grid">
            ${
              care.usage?.length
                ? `<div class="care-block"><h3>Cách sử dụng</h3>${renderBulletList(care.usage)}</div>`
                : ''
            }
            ${
              care.storage?.length
                ? `<div class="care-block"><h3>Bảo quản</h3>${renderBulletList(care.storage)}</div>`
                : ''
            }
            ${
              care.recycling?.length
                ? `<div class="care-block"><h3>Phân loại &amp; Tái chế bao bì</h3>${renderBulletList(care.recycling)}</div>`
                : ''
            }
          </div>
        </section>`
            : ''
        }

        <section class="passport-section" id="lien-he" aria-labelledby="heading-lien-he">
          <h2 id="heading-lien-he">Đơn vị chịu trách nhiệm &amp; Hỗ trợ</h2>
          <dl class="contact-list">
            ${contactRows.join('')}
          </dl>
          ${
            product.contact?.supportNote
              ? `<p class="callout-note">${escapeHtml(product.contact.supportNote)}</p>`
              : ''
          }
        </section>
      </div>
    </div>
  `;

  bindGallery(product);
  bindLightbox();
  bindQrModal(product);
  bindCopyLink(product);
}

function bindGallery(product) {
  const images = product.gallery || [];
  const mainImage = $('#gallery-main-image');
  const captionEl = $('#gallery-caption');
  const zoomBtn = $('#gallery-zoom-btn');
  const thumbs = document.querySelectorAll('[data-gallery-index]');

  let currentIndex = 0;

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.galleryIndex);
      const next = images[idx];
      if (!next || !mainImage) return;
      currentIndex = idx;
      mainImage.src = next.src;
      mainImage.alt = next.alt;
      if (captionEl) captionEl.textContent = next.caption || '';

      thumbs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      const current = images[currentIndex];
      if (current) openLightbox(current.src, current.caption || current.alt);
    });
  }
}

function openLightbox(src, caption) {
  const dialog = $('#lightbox-dialog');
  const img = $('#lightbox-image');
  const cap = $('#lightbox-caption');
  if (!dialog || !img) return;
  img.src = src;
  img.alt = caption || 'Hình ảnh phóng to';
  if (cap) cap.textContent = caption || '';
  dialog.showModal();
}

function bindLightbox() {
  const dialog = $('#lightbox-dialog');
  const closeBtn = $('#lightbox-close');
  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxCaption);
    });
  });

  if (closeBtn && dialog) {
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
}

function bindCopyLink(product) {
  const copyBtn = $('#copy-passport-link');
  const feedback = $('#copy-feedback');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const url = buildPassportUrl(product.id, siteConfig.publicBaseUrl);
    try {
      await navigator.clipboard.writeText(url);
      if (feedback) feedback.textContent = 'Đã sao chép liên kết hộ chiếu sản phẩm.';
    } catch {
      if (feedback) feedback.textContent = `Liên kết: ${url}`;
    }
    window.setTimeout(() => {
      if (feedback) feedback.textContent = '';
    }, 3500);
  });
}

function bindQrModal(product) {
  const dialog = $('#qr-dialog');
  const closeBtn = $('#qr-close');
  const openHeaderBtn = $('#open-qr-header');
  const openInlineBtn = $('#open-qr-inline');
  const qrBox = $('#qr-svg-container');
  const urlInput = $('#qr-url-input');
  const downloadBtn = $('#qr-download-svg');
  const copyQrUrlBtn = $('#qr-copy-url');
  const qrStatus = $('#qr-status');
  const qrProductLabel = $('#qr-product-label');

  if (!dialog || !qrBox || !urlInput) return;

  let currentSvg = '';

  const renderQrForUrl = (rawUrl) => {
    const clean = rawUrl.trim() || buildPassportUrl(product.id, siteConfig.publicBaseUrl);
    try {
      currentSvg = generateQrSvg(clean);
      qrBox.innerHTML = currentSvg;
      if (qrStatus) qrStatus.textContent = '';
    } catch (error) {
      currentSvg = '';
      qrBox.innerHTML = `<p class="qr-error">${escapeHtml(error.message)}</p>`;
    }
  };

  const openModal = () => {
    const defaultUrl = buildPassportUrl(product.id, siteConfig.publicBaseUrl);
    urlInput.value = defaultUrl;
    if (qrProductLabel) {
      qrProductLabel.textContent = `${product.name} · ${siteConfig.brandName} (${product.id})`;
    }
    renderQrForUrl(defaultUrl);
    dialog.showModal();
  };

  openHeaderBtn?.addEventListener('click', openModal);
  openInlineBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  urlInput.addEventListener('input', () => {
    renderQrForUrl(urlInput.value);
  });

  copyQrUrlBtn?.addEventListener('click', async () => {
    const value = urlInput.value.trim();
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      if (qrStatus) qrStatus.textContent = 'Đã sao chép địa chỉ mã QR.';
    } catch {
      if (qrStatus) qrStatus.textContent = 'Không thể tự động sao chép, bạn hãy chọn trực tiếp ô đường dẫn.';
    }
  });

  downloadBtn?.addEventListener('click', () => {
    if (!currentSvg) return;
    const blob = new Blob([currentSvg], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `ma-qr-${product.id.toLowerCase()}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
    if (qrStatus) qrStatus.textContent = 'Đã tải tệp mã QR dạng SVG sắc nét để in ấn.';
  });
}

function init() {
  const { product, notFoundId } = resolveProduct();
  if (!product) {
    renderNotFound(notFoundId);
    const headerQrBtn = $('#open-qr-header');
    if (headerQrBtn) headerQrBtn.hidden = true;
    return;
  }
  renderProduct(product);
}

init();
