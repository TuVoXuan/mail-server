# Quy ước làm việc

## Quy trình

- Mỗi thẻ công việc là một nhánh và một PR. Người còn lại review trước khi merge.
- Không push thẳng vào `main`.
- GĐ0 và GĐ1 làm chung. Từ GĐ2, mỗi người nhận một tính năng trọn từ database đến giao diện.
- Họp ngắn mỗi tuần: xong gì, kẹt gì, tuần tới làm gì.
- Mọi cấu hình nằm trong repo. Không sửa tay trên server mà không ghi lại.
- Mỗi sự cố ghi một bản postmortem ngắn trong `docs/postmortems/`: chuyện gì xảy ra, nguyên nhân,
  cách sửa, cách phòng.

## Tên nhánh

`<loại>/<mô-tả-ngắn>`, chữ thường, không dấu. Ví dụ: `feat/postfix-receive`.

| Loại    | Dùng khi                        |
| ------- | ------------------------------- |
| `feat`  | Thêm tính năng                  |
| `fix`   | Sửa lỗi                         |
| `docs`  | Tài liệu, ADR                   |
| `chore` | Công cụ, cấu hình repo, dọn dẹp |

## Commit

Theo [Conventional Commits](https://www.conventionalcommits.org/): `<loại>: <mô tả>`.
Ví dụ: `feat: nhận thư ở cổng 25`.

## Trước khi mở PR

```bash
pnpm lint
pnpm format:check
pnpm typecheck
```

## Bảo mật

Repo công khai. Không commit `.env`, mật khẩu, khóa DKIM, chứng chỉ hay dữ liệu thư. Nếu lỡ đẩy
một bí mật lên, đổi bí mật đó ngay: xóa commit là không đủ.
