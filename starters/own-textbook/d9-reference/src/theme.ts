// Тема — как на личном сайте в уроках 5.7 и 5.9: атрибут data-theme у <html> и ключ "theme".
// В 8.Д кнопку рисует React (Header.tsx), а здесь остались только действия
import { readText, writeText } from "./storage.ts";

type Theme = "light" | "dark";

const root = document.documentElement;

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function isDark(): boolean {
  if (root.dataset.theme) {
    return root.dataset.theme === "dark";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applySavedTheme(): void {
  const saved = readText("theme");
  if (isTheme(saved)) {
    root.dataset.theme = saved;
  }
}

export function toggleTheme(): void {
  const theme: Theme = isDark() ? "light" : "dark";
  root.dataset.theme = theme;
  writeText("theme", theme);
}
