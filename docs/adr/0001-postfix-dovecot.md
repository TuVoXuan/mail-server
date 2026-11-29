# ADR-001: Dùng Postfix và Dovecot thay vì tự viết mail server

- Trạng thái: Chấp nhận
- Ngày: 2026-11-29

## Bối cảnh

Dự án cần gửi nhận email theo tên miền riêng, chạy trên một VPS có 2–4 GB RAM. Mục tiêu là hiểu cơ
chế hoạt động của mail server và thực hành VPS, Docker, triển khai.

## Phương án

1. Tự viết server SMTP và IMAP bằng TypeScript.
   - Ưu: làm chủ toàn bộ mã nguồn.
   - Nhược: phức tạp, mất nhiều thời gian, tự chịu trách nhiệm về bảo mật và tính tương thích.
2. Thuê dịch vụ email có sẵn.
   - Ưu: dùng được ngay.
   - Nhược: phụ thuộc nhà cung cấp (chi phí, giới hạn dung lượng), không học được cách vận hành.
3. Dùng bộ trọn gói (ví dụ Mailcow).
   - Ưu: dựng nhanh, có sẵn giao diện quản trị.
   - Nhược: che mất phần cấu hình cần học. Mailcow mặc định cần khoảng 6 GB RAM.
4. Tự ghép và cấu hình Postfix, Dovecot.
   - Ưu: phần mềm phổ biến, ổn định; thấy rõ từng thành phần làm gì.
   - Nhược: tự cấu hình mọi thứ, mất thời gian.

## Quyết định

Chọn phương án 4: Postfix chuyển thư, Dovecot giữ hộp thư và xác thực. Cách này cho phép học cơ chế
của mail server mà không phải tự viết giao thức. Tầng ứng dụng vẫn tự viết bằng TypeScript.

## Hệ quả

- Được: hiểu cách mail server hoạt động, có kinh nghiệm vận hành thật, thư nằm trên server của mình.
- Mất: tốn thời gian cấu hình; tự cập nhật bản vá, gỡ lỗi và giữ cho thư không vào spam.
- Xem lại khi: thời gian vận hành tầng mail lấn át việc phát triển ứng dụng, ví dụ hết giai đoạn
  GĐ1 dự kiến mà vẫn chưa gửi nhận được thư với Gmail.
