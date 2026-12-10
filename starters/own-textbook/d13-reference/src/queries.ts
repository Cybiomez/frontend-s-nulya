// Все данные с сервера — через TanStack Query: ключи кэша и функции загрузки в одном месте.
// Компоненты зовут хуки отсюда и не знают ни про api.ts, ни про копию данных
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "./api.ts";
import { fallBackIfOffline, fetchLesson, fetchModules } from "./data.ts";
import { pullProgress, readLocalProgress, rollbackLocal, saveChanges } from "./progress.ts";
import { todayKey } from "./dates.ts";
import { recordDone } from "./stats.ts";
import { readText, writeText } from "./storage.ts";
import { useSession } from "./store/session.ts";
import type { Progress } from "./types.ts";

export function useModules() {
  return useQuery({ queryKey: ["modules"], queryFn: fetchModules });
}

// id — null, если урока нет в оглавлении: тогда не загружаем
export function useLesson(id: string | null) {
  return useQuery({
    queryKey: ["lesson", id],
    queryFn: () => fetchLesson(id ?? ""),
    enabled: id !== null,
  });
}

// Отметки: с сервера в зеркало localStorage, а без связи — из зеркала
async function fetchProgress(): Promise<Progress> {
  if (!useSession.getState().offline) {
    try {
      return await pullProgress();
    } catch (error) {
      fallBackIfOffline(error);
    }
  }
  return readLocalProgress();
}

export function useProgress() {
  return useQuery({ queryKey: ["progress"], queryFn: fetchProgress });
}

// Имя ученика для шапки. Без связи — то, что запомнили при входе
async function fetchName(): Promise<string> {
  if (!useSession.getState().offline) {
    try {
      const me = await api.getMe();
      writeText("my:name", me.name);
      return me.name;
    } catch (error) {
      fallBackIfOffline(error);
    }
  }
  return readText("my:name") ?? "";
}

export function useName(enabled: boolean) {
  return useQuery({ queryKey: ["me"], queryFn: fetchName, enabled });
}

// Отметка галочки — мутация с оптимистичным обновлением:
// 1) onMutate — сразу показать новую отметку, не дожидаясь сервера, и запомнить, что было;
// 2) сервер подтвердил — всё уже на экране, лишний запрос не нужен;
// 3) сервер отказал — onError возвращает как было: на экране и в зеркале.
// Урок 13.Д: отметка сохранилась — onSuccess записывает день в дневник статистики
export function useSaveChecks() {
  const queryClient = useQueryClient();
  const offline = useSession((state) => state.offline);

  return useMutation({
    mutationFn: (changes: Progress) => saveChanges(changes, !offline),
    onMutate: async (changes) => {
      // Запрос отметок, который уже в пути, принёс бы старое и затёр бы новую отметку — отменяем
      await queryClient.cancelQueries({ queryKey: ["progress"] });
      const previous = queryClient.getQueryData<Progress>(["progress"]) ?? {};
      queryClient.setQueryData<Progress>(["progress"], { ...previous, ...changes });
      return { previous };
    },
    onSuccess: (_data, changes) => {
      recordDone(changes, todayKey());
    },
    onError: (_error, changes, context) => {
      if (context) {
        queryClient.setQueryData<Progress>(["progress"], context.previous);
        rollbackLocal(changes, context.previous);
      }
    },
  });
}
