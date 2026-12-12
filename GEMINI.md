# Quy tắc dự án web cá nhân

## 1. Đơn giản & kiểm soát thư viện
- Ưu tiên giải pháp đơn giản, gọn nhẹ, ít dependency nhất có thể.
- **Không tự ý cài thêm thư viện ngoài** khi chưa hỏi và được người dùng đồng ý.

## 2. Thiết kế giao diện (UI/UX)
- Thiết kế **mobile-first**, hiển thị tốt trên cả điện thoại và màn hình lớn.
- Ưu tiên chữ dễ đọc, phân cấp rõ ràng, tương phản màu tốt (tối thiểu WCAG AA) và khoảng trắng thoáng.
- **Tránh giao diện rập khuôn kiểu AI**: không lạm dụng gradient tím/neon, không dùng chữ in hoa trang trí tràn lan, không đánh số thứ tự `01 / 02 / 03` vô nghĩa.
- Khi thiết kế mới hoặc tinh chỉnh giao diện, áp dụng hướng dẫn trong skill `.agents/skills/frontend-design/SKILL.md`.

## 3. Ngôn ngữ nội dung
- Dùng **tiếng Việt tự nhiên**, rõ ràng, gọn gàng cho toàn bộ nội dung hiển thị trên web (trừ khi người dùng yêu cầu ngôn ngữ khác).

## 4. Kiểm tra thực tế sau khi sửa UI
- Sau mỗi lần thay đổi giao diện, luôn khởi chạy dev server và mở kiểm tra thực tế bằng browser tích hợp (rà soát cả mobile lẫn desktop và lỗi console) trước khi báo hoàn tất.
