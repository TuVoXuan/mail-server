# ADR-003: Gửi thư đi trực tiếp qua cổng 25

- Trạng thái: Chấp nhận
- Ngày: 2026-11-28

## Bối cảnh

Hệ thống cần gửi thư tới các nhà cung cấp như Gmail và Outlook. VPS đã được kiểm tra là kết nối
được cổng 25 cả hai chiều.

## Phương án

1. Postfix gửi trực tiếp từ IP của VPS qua cổng 25.
   - Ưu: không phụ thuộc dịch vụ bên thứ ba; hiểu được toàn bộ đường đi của thư.
   - Nhược: tự xây uy tín IP; thư dễ vào spam hoặc bị từ chối nếu IP chưa đủ uy tín.
2. Relay qua Amazon SES.
   - Ưu: dùng hạ tầng gửi và uy tín IP của nhà cung cấp.
   - Nhược: phụ thuộc bên thứ ba; tính phí theo lượng thư; tài khoản mới bị giới hạn cho tới khi
     được duyệt; thư đi qua hệ thống của họ.

## Quyết định

Chọn phương án 1 vì VPS dùng được cổng 25 nên không cần dịch vụ ngoài.

## Hệ quả

- Được: không phụ thuộc và không trả phí cho dịch vụ gửi thư; học được cách gửi thư thật.
- Mất: tự giữ PTR, SPF, DKIM, DMARC đúng và theo dõi danh sách đen; IP mới nên bắt đầu gửi ít.
- Xem lại khi: Gmail hoặc Outlook vẫn từ chối hoặc đưa thư vào spam dù PTR, SPF, DKIM, DMARC đã
  đúng và IP không nằm trong danh sách đen. Khi đó đặt `relayhost` trong Postfix để gửi qua một
  dịch vụ relay SMTP.
- Nếu đổi IP hoặc VPS: kiểm tra lại cổng 25, PTR và danh sách đen.
