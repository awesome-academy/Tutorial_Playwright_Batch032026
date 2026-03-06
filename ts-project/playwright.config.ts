import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  reporter: 'html',

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    baseURL: 'https://www.saucedemo.com/',
  },

projects: [
    // Setup project để chạy .setup.ts files
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts$/,  // ✅ Nhận diện .setup.ts files
      use: { ...devices['Desktop Chrome'] }
    },

    // Main test projects
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json'  // Sử dụng auth state
      },
      dependencies: ['setup'],  // Chạy setup trước
    },
  ],
});