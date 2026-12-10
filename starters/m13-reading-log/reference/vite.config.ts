import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Настройки Vite и Vitest — как у трекера привычек, урок 10.1.
// base — папка сайта на GitHub Pages: https://<логин>.github.io/reading-log/
export default defineConfig({
  plugins: [react()],
  base: "/reading-log/",
  test: {
    include: ["src/**/*.test.ts"], // тесты — только чистые функции, страница не нужна
  },
});
