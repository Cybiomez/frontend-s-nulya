// Данные учебника: с сервера, а если связи нет — из запасной копии (как в 5.Д).
// Отображению (views.ts) всё равно, откуда пришёл урок: формат у сервера и у копии один — типы из types.ts
import * as api from "./api.ts";
import type { Lesson, LessonInfo, Module } from "./types.ts";
import modulesJson from "./data/modules.json";
import lesson43 from "./data/lessons/4-3.json";
import lesson44 from "./data/lessons/4-4.json";
import lesson4d from "./data/lessons/4-d.json";

// Копию данных проверяет компилятор: не подойдёт под тип — ошибка в tsc, а не в браузере
const copyModules: Module[] = modulesJson;
const copyLessons: Lesson[] = [lesson43, lesson44, lesson4d];

let modules: Module[] = [];
let offline = false;
let lessonCache = new Map<string, Lesson>(); // уроки, которые уже загрузили: второй раз сервер не спрашиваем

export function isOfflineMode(): boolean {
  return offline;
}

// Модули — один раз при запуске. Нет связи — берём копию и включаем режим «нет связи»
export async function loadModules(): Promise<Module[]> {
  try {
    modules = await api.getModules();
    offline = false;
  } catch (error) {
    if (!api.isOffline(error)) {
      throw error; // 401 и прочие ошибки — не повод молча показывать копию
    }
    modules = copyModules;
    offline = true;
  }
  return modules;
}

export function getModules(): Module[] {
  return modules;
}

// Номер и название урока — из списка модулей
export function getLessonInfo(id: string | null): LessonInfo | undefined {
  for (const module of modules) {
    const info = module.lessons.find((lesson) => lesson.id === id);
    if (info) {
      return info;
    }
  }
  return undefined;
}

// Урок целиком. undefined — текста нет: в режиме «нет связи» урок не попал в копию
export async function loadLesson(id: string): Promise<Lesson | undefined> {
  const cached = lessonCache.get(id);
  if (cached) {
    return cached;
  }
  if (!offline) {
    try {
      const lesson = await api.getLesson(id);
      lessonCache.set(id, lesson);
      return lesson;
    } catch (error) {
      if (!api.isOffline(error)) {
        throw error; // 404 «Такого урока нет», 401 и прочее — пусть разбирается main.ts
      }
      offline = true; // связь пропала посреди работы — дальше работаем с копией
    }
  }
  return copyLessons.find((lesson) => lesson.id === id);
}

// Выход: забыть всё, что пришло с сервера для этого ученика
export function clearData(): void {
  modules = [];
  lessonCache = new Map();
}
