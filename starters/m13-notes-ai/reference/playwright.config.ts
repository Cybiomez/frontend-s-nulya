// Настройки Playwright — урок 11.5, по образцу урока 10.3
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // одна база на все тесты — по очереди
  reporter: "html",
  expect: { timeout: 10_000 }, // сервер с базой отвечает дольше, чем Vite с подставленными ответами
  use: {
    baseURL: "http://localhost:3000",
    locale: "ru-RU",
    timezoneId: "Europe/Moscow",
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Собранный сайт, как на Vercel: next dev собирает каждую страницу при первом заходе — тесту это долго
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000, // сборка + запуск
    // Своя база для тестов: заметки из тестов не смешиваются с вашими
    env: { TURSO_DATABASE_URL: "file:e2e.db" },
  },
});
