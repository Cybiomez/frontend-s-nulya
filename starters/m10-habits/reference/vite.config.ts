import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "vitest/config";

// defineConfig из vitest/config — тот же, что у Vite, плюс раздел test (урок 10.1).
// mode — режим запуска: development для npm run dev, production для npm run build, analyze — урок 10.4
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    // npm run analyze — карта сборки dist/stats.html: из чего состоит код сайта и сколько весит
    mode === "analyze" && visualizer({ filename: "dist/stats.html", gzipSize: true, open: true }),
  ],
  // Где живёт сайт. GitHub Pages — в папке https://<логин>.github.io/habits/ (урок 4.4),
  // Vercel — в корне своего адреса. Vercel при сборке ставит переменную окружения VERCEL — урок 10.6
  base: process.env.VERCEL ? "/" : "/habits/",
  test: {
    environment: "jsdom", // для тестов компонентов нужна «страница» — урок 10.2
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"], // в папке e2e — тесты Playwright, не Vitest: урок 10.3
  },
}));
