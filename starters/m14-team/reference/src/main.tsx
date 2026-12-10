// Точка входа: кэш запросов и маршрутизатор вокруг всего приложения
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import "./index.css";
import { App } from "./App.tsx";
import { ApiError } from "./api/auth.ts";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // профиль меняется редко: пять минут без повторных запросов
      // Повторять только «нет связи» и ошибки сервера (5xx). 401 повтор не исправит
      retry: (failureCount, error) =>
        failureCount < 2 &&
        !(error instanceof ApiError && error.status >= 400 && error.status < 500),
    },
  },
});

// HashRouter, а не BrowserRouter: сайт на GitHub Pages, а там прямая ссылка /habits/stats
// дала бы 404. Адрес после # сервер не видит — урок 9.1
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <App />
      </HashRouter>
    </QueryClientProvider>
  </StrictMode>,
);
