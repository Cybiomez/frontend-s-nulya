// Подготовка перед тестами: Vitest выполняет этот файл до каждого файла с тестами (setupFiles в vite.config.ts)
import "@testing-library/jest-dom/vitest"; // проверки для страницы: toBeInTheDocument, toBeDisabled…
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// После каждого теста — убрать отрисованное и очистить localStorage: тесты не должны влиять друг на друга
afterEach(() => {
  cleanup();
  localStorage.clear();
});
