// Точка входа: тема — до первой отрисовки, чтобы страница не мигнула светлой, затем React
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles/main.scss";
import { App } from "./App.tsx";
import { applySavedTheme } from "./theme.ts";

applySavedTheme();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
