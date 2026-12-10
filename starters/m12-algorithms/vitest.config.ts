// Настройки Vitest — урок 12.4. Ваши решения — в src, эталон проверяется отдельно: npm run test:reference
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
  },
});
