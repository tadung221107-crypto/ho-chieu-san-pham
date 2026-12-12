# Hộ chiếu số sản phẩm (Digital Product Passport)

Trang web tĩnh gọn nhẹ (HTML/CSS/JS thuần, không dependency ngoài) dành cho người tiêu dùng quét mã QR trên sản phẩm để xem nguồn gốc, thành phần, hành trình sản xuất, chứng nhận và hướng dẫn sử dụng/tái chế.

## Cấu trúc thư mục

- `index.html` — Trang hộ chiếu chính.
- `data/products.js` — Toàn bộ nội dung sản phẩm (hỗ trợ nhiều sản phẩm qua tham số `?id=MA-HO-CHIEU`).
- `assets/images/` — Nơi đặt ảnh thật của sản phẩm và giấy chứng nhận.
- `assets/css/styles.css` — Giao diện mobile-first tối ưu cho màn hình điện thoại khi quét QR.
- `assets/js/app.js` — Xử lý hiển thị dữ liệu, bộ ảnh, phóng to chứng nhận và hộp thoại mã QR.
- `assets/js/qr.js` — Bộ tạo mã QR thuần JS (ISO/IEC 18004, xuất SVG sắc nét để in tem).
- `.github/workflows/pages.yml` — Workflow tự động triển khai lên GitHub Pages.

## Chạy xem trước trên máy

```powershell
npm run dev
```

Sau đó mở `http://127.0.0.1:4173`.

## Thay dữ liệu & hình ảnh thật

1. Sao chép ảnh sản phẩm và ảnh chứng nhận vào thư mục `assets/images/`.
2. Cập nhật thông tin trong `data/products.js` và đổi `showDemoBanner: false`.
3. Khi muốn thêm sản phẩm mới, thêm một phần tử mới vào mảng `products` với `id` riêng; đường dẫn QR tương ứng sẽ là `https://<ten-github>.github.io/<ten-repo>/?id=<ID-SAN-PHAM>`.

## Triển khai lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ `ho-chieu-san-pham`).
2. Chạy lệnh đẩy mã nguồn từ thư mục dự án:

```powershell
git init -b main
git add .
git commit -m "Khoi tao ho chieu so san pham"
git remote add origin https://github.com/<ten-github>/<ten-repo>.git
git push -u origin main
```

3. Trên GitHub, vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
4. Sau khoảng 1 phút, trang web sẽ hoạt động tại `https://<ten-github>.github.io/<ten-repo>/`.
5. Mở trang đó, bấm nút **Mã QR** ở góc phải để tải tệp SVG sắc nét in lên tem nhãn sản phẩm.
