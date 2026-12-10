// Настройки Playwright — урок 10.3. Начало сделал мастер npm init playwright, лишнее убрано
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // забытый test.only на сервере CI — ошибка, а не тихий пропуск остальных
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:5173",
    locale: "ru-RU", // подписи дат — «чт 3 дек.», как у человека в России
    timezoneId: "Europe/Moscow",
    screenshot: "only-on-failure", // упал — снимок экрана в отчёт
    trace: "on-first-retry", // запись прогона, если тест упал и его повторили — урок 10.6
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Перед тестами — запустить сайт. Уже запущен у вас (npm run dev) — взять его
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173/habits/",
    reuseExistingServer: !process.env.CI,
  },
});
