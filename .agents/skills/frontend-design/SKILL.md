---
name: frontend-design
description: >-
  Guides intentional color palette, Vietnamese-friendly typography, and mobile-first
  layout choices for personal websites. Use this skill whenever designing, building,
  or refining pages, sections, or visual styles.
---

# Hướng dẫn thiết kế UI gọn nhẹ cho web cá nhân

Áp dụng các nguyên tắc dưới đây trước khi viết HTML/CSS để giao diện có cá tính riêng, dễ đọc và không rơi vào mẫu AI rập khuôn.

## 1. Xác định hướng thẩm mỹ theo mục đích
Chọn một tông chủ đạo rõ ràng trước khi chọn màu và font:
- **Giới thiệu / CV**: tối giản kiểu biên tập (editorial), ưu tiên chữ sắc nét, bố cục 1 cột thoáng.
- **Portfolio / Blog**: ấm áp, giàu tính đọc, làm nổi bật bài viết và ảnh dự án.
- **Công cụ tương tác**: gọn gàng, tương phản rõ giữa vùng điều khiển và vùng kết quả.

## 2. Bảng màu tiết chế
- Giới hạn bảng màu theo tỷ lệ **nền (chủ đạo) – chữ (tương phản cao) – 1 màu nhấn (accent)**.
- Chọn nền có sắc độ nhẹ (như trắng ngà `#FAF9F6`, xám giấy `#F7F7F5`, hoặc tối ấm `#141413`) thay vì kết hợp tím/xanh neon gradient.
- Dùng màu nhấn có chủ đích cho liên kết, nút hành động chính và trạng thái focus/hover.
- Đảm bảo độ tương phản chữ thường đạt tối thiểu `4.5:1` (WCAG AA).

## 3. Typography & tiếng Việt
- Chỉ dùng font hỗ trợ đầy đủ dấu tiếng Việt để tránh lỗi rơi font (fallback):
  - **Thân bài dễ đọc**: `Be Vietnam Pro`, `Inter`, `Plus Jakarta Sans`, hoặc `Source Sans 3`.
  - **Tiêu đề có điểm nhấn (tùy chọn)**: `Newsreader`, `Lora`, hoặc `Merriweather` khi muốn chất biên tập.
  - **Mã nguồn / dữ liệu**: `JetBrains Mono` hoặc `IBM Plex Mono`.
- Giới hạn tối đa **2 họ font** trong toàn trang.
- Giữ độ dài dòng văn bản khoảng `60ch–72ch`, `line-height` từ `1.6` đến `1.75` cho đoạn văn.
- Tạo phân cấp bằng cỡ chữ, độ đậm và khoảng cách — không lạm dụng chữ in hoa (`uppercase`) kéo giãn hay nhãn trang trí thừa.

## 4. Bố cục mobile-first có chủ đích
- Bắt đầu từ bố cục **1 cột cho mobile** (khoảng `360px–430px`), sau đó mở rộng sang tablet/desktop bằng CSS Grid hoặc Flexbox.
- Dùng khoảng trắng nhất quán (thang spacing cố định) và đường kẻ mảnh để tách phần; tránh bọc mọi khối nội dung vào thẻ (card) đồng loạt có bóng đổ nặng.
- Không thêm số thứ tự `01 / 02 / 03`, huy hiệu (badge) hay icon trang trí nếu chúng không mang thông tin thực sự cho người đọc.

## 5. Tự kiểm tra bằng browser tích hợp
Trước khi báo hoàn tất thay đổi UI, chạy dev server và mở kiểm tra trên browser tích hợp:
1. Kiểm tra ở cả màn hình **mobile (~390px)** và **desktop (~1280px)**, đảm bảo không có thanh cuộn ngang ngoài ý muốn.
2. Xác nhận dấu tiếng Việt hiển thị đồng đều, không vỡ font, độ tương phản dễ đọc.
3. Kiểm tra trạng thái tương tác (hover, focus bàn phím, liên kết, nút bấm) và đảm bảo Console không có lỗi.
