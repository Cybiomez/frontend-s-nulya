// Кэш запросов — один на весь сайт. Отдельный модуль, чтобы до него дотянуться и вне компонентов:
// при выходе кэш прошлого ученика стирается целиком
import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./api.ts";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Пять минут данные свежие: вернулись на главную или к уроку — из кэша, без запроса
      staleTime: 5 * 60 * 1000,
      // «Нет связи» до сюда не доходит: data.ts сам переходит на копию. Ответы 4xx (401, 404)
      // повтором не исправить, а сбой сервера 5xx — один раз повторить
      retry: (failureCount, error) =>
        failureCount < 1 && !(error instanceof ApiError && error.status < 500),
    },
  },
});
