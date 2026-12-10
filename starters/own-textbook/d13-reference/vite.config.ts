import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// defineConfig из vitest/config — тот же, что у Vite, плюс раздел test (уроки 10.1–10.2)
export default defineConfig({
  plugins: [react()],
  // Сайт на GitHub Pages живёт в папке https://<логин>.github.io/own-textbook/ — урок 4.4.
  // Назвали репозиторий иначе — поменяйте имя и здесь
  base: "/own-textbook/",
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"], // в папке e2e — тесты Playwright, не Vitest
  },
});
