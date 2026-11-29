# ADR-002: Dovecot là nơi duy nhất giữ thư gốc

- Trạng thái: Chấp nhận
- Ngày: 2026-11-29

## Bối cảnh

Hệ thống có Dovecot (hộp thư) và PostgreSQL (ứng dụng). Cần quyết định nơi giữ thư gốc để mọi thiết
bị thấy cùng một trạng thái.

## Phương án

1. Lưu thư ở cả Dovecot và PostgreSQL.
   - Ưu: ứng dụng truy vấn thư bằng SQL, nhanh và linh hoạt.
   - Nhược: hai bản có thể lệch nhau, gây nhầm lẫn cho người dùng; tốn thêm dung lượng.
2. Chỉ Dovecot giữ thư gốc.
   - Ưu: một nguồn sự thật duy nhất; ứng dụng mail và webmail luôn thống nhất qua IMAP.
   - Nhược: webmail phải truy cập thư qua IMAP; dữ liệu suy ra phải được đồng bộ.

## Quyết định

Chọn phương án 2. PostgreSQL chỉ giữ tài khoản, cấu hình (tên miền, địa chỉ phụ, hạn mức) và dữ
liệu dựng lại được từ thư gốc (chỉ mục tìm kiếm, embedding, bản tóm tắt).

## Hệ quả

- Được: không có hai bản thư lệch nhau; mất dữ liệu suy ra thì dựng lại được.
- Mất: truy vấn thư qua IMAP khó hơn SQL; chỉ mục trễ hơn hộp thư; khi `UIDVALIDITY` đổi phải lập
  chỉ mục lại.
- Sao lưu: bắt buộc gồm Maildir và dữ liệu tài khoản, cấu hình trong PostgreSQL. Dữ liệu suy ra là
  tùy chọn.
- Xem lại khi: truy cập qua IMAP quá chậm cho webmail dù đã có bộ nhớ đệm.
