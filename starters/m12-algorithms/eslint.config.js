// Настройки ESLint — как в уроке 7.6, без React
import js from "@eslint/js";
import prettier from "eslint-config-prettier/flat";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  {
    files: ["**/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommended, prettier],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // В заготовках параметры функций ещё не используются — это не ошибка
      "@typescript-eslint/no-unused-vars": ["error", { args: "none" }],
    },
  },
]);
