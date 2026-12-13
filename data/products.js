/**
 * Dữ liệu Hộ chiếu số sản phẩm (Digital Product Passport) — Phù Sa Đỏ.
 */

export const siteConfig = {
  brandName: 'Phù Sa Đỏ',
  passportSystemName: 'Hộ chiếu số sản phẩm',
  showDemoBanner: false,
  demoBannerText: '',
  /** Địa chỉ GitHub Pages công khai dùng để tạo mã QR cho thiết bị khác quét */
  publicBaseUrl: 'https://tadung221107-crypto.github.io/ho-chieu-san-pham/'
};

export const products = [
  {
    id: 'DPP-VN-2026-0001',
    status: {
      verified: true,
      label: 'Sản phẩm chính hãng · Đã xác thực',
      verifiedDate: '14/12/2026'
    },
    name: 'Tôm khô',
    subtitle:
      'Tôm đất thiên nhiên Cà Mau đóng hũ thủy tinh 100g, giữ trọn vị ngọt tự nhiên của đặc sản miền Tây.',
    category: 'Phù Sa Đỏ · Đặc sản Cà Mau',
    summary:
      'Tôm khô Phù Sa Đỏ được chế biến từ nguồn tôm đất thiên nhiên Cà Mau kết hợp muối và gia vị vừa vặn, đóng gói trong hũ thủy tinh khối lượng 100g giúp bảo quản tốt và dễ dàng tra cứu minh bạch thông tin qua mã QR.',
    quickFacts: [
      { label: 'Mã hộ chiếu', value: 'DPP-VN-2026-0001', mono: true },
      { label: 'Số lô sản xuất', value: 'LO-2026-01', mono: true },
      { label: 'Xuất xứ', value: 'Tỉnh Cà Mau, Việt Nam' },
      { label: 'Khối lượng', value: '100g' },
      { label: 'Quy cách', value: 'Hũ thủy tinh' },
      { label: 'Hạn sử dụng', value: '18–24 tháng' }
    ],
    gallery: [
      {
        src: './assets/images/san-pham-chinh.jpg',
        alt: 'Ảnh chính sản phẩm Tôm khô Phù Sa Đỏ hũ thủy tinh 100g',
        caption: 'Ảnh chính sản phẩm — Tôm khô Phù Sa Đỏ (hũ thủy tinh 100g)'
      },
      {
        src: './assets/images/can-canh.jpg',
        alt: 'Ảnh cận cảnh Tôm khô Phù Sa Đỏ từ tôm đất thiên nhiên Cà Mau',
        caption: 'Ảnh cận cảnh — Tôm đất thiên nhiên Cà Mau'
      },
      {
        src: './assets/images/bao-bi.jpg',
        alt: 'Ảnh bao bì nhãn sản phẩm Tôm khô Phù Sa Đỏ',
        caption: 'Ảnh bao bì — Thiết kế nhãn sản phẩm Tôm khô Phù Sa Đỏ'
      }
    ],
    specifications: [
      { label: 'Khối lượng', value: '100g' },
      { label: 'Địa điểm sản xuất', value: 'Tỉnh Cà Mau, Việt Nam' },
      { label: 'Tiêu chuẩn áp dụng', value: 'ISO' }
    ],
    materials: {
      intro: 'Thông tin minh bạch tỷ lệ thành phần trong sản phẩm Tôm khô Phù Sa Đỏ.',
      items: [
        {
          name: 'Tôm đất thiên nhiên',
          percent: 95,
          origin: 'Tôm Cà Mau',
          note: 'Tôm đất thiên nhiên chiếm 95%.'
        },
        {
          name: 'Muối và gia vị',
          percent: 5,
          origin: '',
          note: 'Vật liệu phụ trợ là muối và gia vị chiếm 5%.'
        }
      ],
      safetyNote:
        'Lưu ý an toàn / dị ứng: Không sử dụng nếu dị ứng với các thành phần trong sản phẩm.'
    },
    journey: [],
    certificates: [],
    certificatesNotice: 'Sẽ được bổ sung khi phát hành ra thị trường.',
    careAndSustainability: null,
    contact: {
      company: 'Doanh nghiệp Phù Sa Đỏ',
      hotline: '0969 517 304',
      email: 'phusado@gmail.com',
      website: 'https://phusado.vn',
      supportNote:
        'Nếu cần xác minh sản phẩm hoặc phản hồi chất lượng, vui lòng liên hệ kèm mã hộ chiếu ở trên.'
    }
  }
];
