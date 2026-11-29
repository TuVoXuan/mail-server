# mail-server

Hệ thống email và lưu trữ tự vận hành: Postfix, Dovecot, Rspamd cho tầng mail, tầng ứng dụng viết
bằng TypeScript.

## Cấu trúc

```
mail/          cấu hình Postfix, Dovecot, Rspamd
apps/backend/  API (TypeScript)
apps/web/      webmail và trang quản trị
docs/adr/      các quyết định kiến trúc
```

## Bắt đầu

Cần Git và Node.js 24.

```bash
corepack enable
pnpm install
cp .env.example .env
pnpm lint
```

`pnpm install` cũng cài Git hooks để kiểm tra mã và thông điệp commit khi bạn commit.

Xem [quy ước làm việc](CONTRIBUTING.md) trước khi tạo nhánh.
