// Свой хук: загрузить данные, пока компонент на экране (урок 8.6).
// В уроке 9.3 то же самое, только с кешем и повторами, сделает TanStack Query
import { useEffect, useState } from "react";

// Что сейчас с загрузкой — ровно одно из четырёх
export type FetchState<T> =
  | { status: "idle" } // загружать нечего: key — null
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

// Последний ответ — вместе с key, для которого он пришёл
type Result<T> = { key: string; state: FetchState<T> };

function errorText(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Что-то пошло не так. Попробуйте ещё раз.";
  }
  if (error.name === "TimeoutError") {
    return "Сервер долго не отвечает. Попробуйте ещё раз.";
  }
  if (error.name === "TypeError") {
    return "Нет связи с сервером. Проверьте интернет.";
  }
  return error.message;
}

// key — что загрузить (например, название города), null — ничего.
// load — функция загрузки, объявленная ВНЕ компонента, как getWeather в api.ts:
// новая функция на каждой отрисовке — новый запуск эффекта, и так без конца
export function useFetch<T>(
  key: string | null,
  load: (key: string, signal: AbortSignal) => Promise<T>,
): FetchState<T> {
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    if (key === null) {
      return;
    }
    const controller = new AbortController();
    load(key, controller.signal).then(
      (data) => setResult({ key, state: { status: "success", data } }),
      (error: unknown) => {
        if (!controller.signal.aborted) {
          setResult({ key, state: { status: "error", message: errorText(error) } });
        }
      },
    );
    // Уборка: key поменялся или компонент убрали — старый запрос отменяем
    return () => controller.abort();
  }, [key, load]);

  if (key === null) {
    return { status: "idle" };
  }
  if (result === null || result.key !== key) {
    return { status: "loading" }; // ответа для этого key ещё нет — значит, ждём
  }
  return result.state;
}
