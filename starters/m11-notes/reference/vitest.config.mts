// Настройки Vitest — урок 11.5. Тестируем функции из lib: без браузера и без Next.js
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true, // понимать импорты вида @/lib/… — как в tsconfig.json
  },
  test: {
    include: ["lib/**/*.test.ts"],
    env: { TURSO_DATABASE_URL: ":memory:" }, // база в памяти: у каждого прогона своя, чистая
  },
});
