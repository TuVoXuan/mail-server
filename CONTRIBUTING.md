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

Theo [Conventional Commits](https://www.conventionalcommits.org/): `<loại>: <mô tả>`, có thể thêm
phạm vi: `<loại>(<phạm vi>): <mô tả>`. Ví dụ: `feat(postfix): nhận thư ở cổng 25`.

- Loại hợp lệ: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `build`, `perf`, `style`,
  `revert`.
- Mô tả bắt đầu bằng **chữ thường**, không có dấu chấm cuối. `feat: Đổi cổng` bị từ chối.
- Dòng đầu tối đa 100 ký tự.

## Git hooks

`pnpm install` tự cài hai hook:

| Hook         | Việc làm                                                          |
| ------------ | ----------------------------------------------------------------- |
| `pre-commit` | Chạy ESLint và Prettier trên các tệp đang commit, tự sửa nếu được |
| `commit-msg` | Kiểm tra thông điệp commit bằng commitlint                        |

Không dùng `git commit --no-verify` để bỏ qua. Nếu hook báo `command not found` khi commit từ ứng
dụng đồ họa, thêm lệnh nạp Node (fnm, nvm...) vào `~/.config/husky/init.sh`.

## Trước khi mở PR

```bash
pnpm lint
pnpm format:check
pnpm typecheck
```

## Bảo mật

Repo công khai. Không commit `.env`, mật khẩu, khóa DKIM, chứng chỉ hay dữ liệu thư. Nếu lỡ đẩy
một bí mật lên, đổi bí mật đó ngay: xóa commit là không đủ.
