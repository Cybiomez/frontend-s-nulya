// Данные учебника: с сервера, а если связи нет — из запасной копии (как в 5.Д).
// В 9.Д кэш и «уже загружено» ведёт TanStack Query (queries.ts), поэтому здесь только загрузка:
// своего lessonCache и переменной modules больше нет. Режим «нет связи» — в хранилище session
import * as api from "./api.ts";
import { useSession } from "./store/session.ts";
import type { Lesson, LessonInfo, Module } from "./types.ts";
import modulesJson from "./data/modules.json";
import lesson43 from "./data/lessons/4-3.json";
import lesson44 from "./data/lessons/4-4.json";
import lesson4d from "./data/lessons/4-d.json";

// Копию данных проверяет компилятор: не подойдёт под тип — ошибка в tsc, а не в браузере
const copyModules: Module[] = modulesJson;
const copyLessons: Lesson[] = [lesson43, lesson44, lesson4d];

function isOfflineMode(): boolean {
  return useSession.getState().offline;
}

// Ошибка «нет связи» — включить режим «нет связи» и сказать «бери копию». Остальные — бросить дальше
export function fallBackIfOffline(error: unknown): void {
  if (!api.isOffline(error)) {
    throw error; // 401, 404 и прочее — не повод молча показывать копию
  }
  useSession.getState().setOffline(true);
}

export async function fetchModules(): Promise<Module[]> {
  if (!isOfflineMode()) {
    try {
      return await api.getModules();
    } catch (error) {
      fallBackIfOffline(error);
    }
  }
  return copyModules;
}

// Урок целиком. null — текста нет: в режиме «нет связи» урок не попал в копию.
// null, а не undefined: TanStack Query не принимает undefined как результат загрузки
export async function fetchLesson(id: string): Promise<Lesson | null> {
  if (!isOfflineMode()) {
    try {
      return await api.getLesson(id);
    } catch (error) {
      fallBackIfOffline(error);
    }
  }
  return copyLessons.find((lesson) => lesson.id === id) ?? null;
}

// Плашка «Продолжить»: последний открытый урок, если он есть в оглавлении, иначе «Начать» с первого.
// null — уроков нет совсем. Урок 10.Д: вынесено из ContinueCard, чтобы проверить тестами
export function continueTarget(
  modules: Module[],
  last: string | null,
): { lesson: LessonInfo; resume: boolean } | null {
  const lastInfo = getLessonInfo(modules, last);
  if (lastInfo) {
    return { lesson: lastInfo, resume: true };
  }
  const first = modules.flatMap((module) => module.lessons)[0];
  return first ? { lesson: first, resume: false } : null;
}

// Номер и название урока — из списка модулей
export function getLessonInfo(modules: Module[], id: string | null): LessonInfo | undefined {
  for (const module of modules) {
    const info = module.lessons.find((lesson) => lesson.id === id);
    if (info) {
      return info;
    }
  }
  return undefined;
}
