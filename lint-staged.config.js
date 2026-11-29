// Chỉ kiểm tra các tệp đang được commit. Hai mẫu không trùng nhau để tránh sửa cùng một tệp song song.
export default {
  '*.{js,mjs,cjs,ts,tsx}': ['eslint --fix --max-warnings=0 --no-warn-ignored', 'prettier --write'],
  '!(*.{js,mjs,cjs,ts,tsx})': 'prettier --write --ignore-unknown',
};
