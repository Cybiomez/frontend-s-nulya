// Точка входа: кэш запросов (урок 9.3) и маршрутизатор (урок 9.1) — вокруг всего приложения
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import { App } from "./App.tsx";
import { ApiError } from "./api.ts";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Минуту данные считаются свежими: вернулись на страницу — показываем из кэша, без запроса
      staleTime: 60 * 1000,
      // Повторять, только если сервер не ответил или сломался (5xx). Ответ 404 повтор не исправит
      retry: (failureCount, error) =>
        failureCount < 2 && !(error instanceof ApiError && error.status < 500),
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
);
