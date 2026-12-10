// Настройки ESLint: из мастера Vite для React, плюс Prettier — как в уроке 7.6
import js from "@eslint/js";
import prettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "coverage", "playwright-report", "test-results"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended, // правила хуков: урок 8.6
      reactRefresh.configs.vite, // файлы компонентов — только компоненты: урок 8.2
      prettier,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
]);
