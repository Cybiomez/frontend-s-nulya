// Точка входа: тема — до первой отрисовки, чтобы страница не мигнула светлой, затем кэш запросов,
// маршрутизатор и React. HashRouter — для GitHub Pages: адрес после # сервер не видит (урок 9.1).
// Заодно работают ссылки #/lessons/<id> внутри HTML уроков — их собирает сборщик учебника
import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import "../styles/main.scss";
import { App } from "./App.tsx";
import { queryClient } from "./queryClient.ts";
import { applySavedTheme } from "./theme.ts";

applySavedTheme();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <App />
      </HashRouter>
    </QueryClientProvider>
  </StrictMode>,
);
