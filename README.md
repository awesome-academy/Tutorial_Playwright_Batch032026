 # Tutorial_Playwright_Batch032026# 🚀 Dự án Automation Test với Playwright

Dự án này sử dụng **Playwright** để tự động hóa kiểm thử trên trang [Playwrightvn Register Page](https://material.playwrightvn.com).

## 🛠️ Cài đặt ban đầu

Trước khi bắt đầu, hãy đảm bảo bạn đã cài đặt [Node.js](https://nodejs.org).

1. **Cài đặt các thư viện (Dependencies):**
   ```bash
   npm install
1. Chạy tất cả các test (Chế độ ẩn danh)
    npx playwright test
2. Chạy một file cụ thể (Ví dụ: btth.form.spec.ts)
    npx playwright test btth.form.spec.ts
3. Chạy với giao diện người dùng (UI Mode - Khuyên dùng)
Lệnh này giúp bạn xem từng bước chạy và debug dễ dàng:
    npx playwright test --ui