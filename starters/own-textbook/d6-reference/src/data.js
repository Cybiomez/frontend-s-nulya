// Данные учебника: с сервера, а если связи нет — из запасной копии (как в 5.Д).
// Отображению (views.js) всё равно, откуда пришёл урок: формат у сервера и у копии один.
import * as api from "./api.js";
import copyModules from "./data/modules.json";
import lesson43 from "./data/lessons/4-3.json";
import lesson44 from "./data/lessons/4-4.json";
import lesson4d from "./data/lessons/4-d.json";

const copyLessons = [lesson43, lesson44, lesson4d];

let modules = [];
let offline = false;
let lessonCache = {}; // уроки, которые уже загрузили, по id: второй раз сервер не спрашиваем

export function isOfflineMode() {
  return offline;
}

// Модули — один раз при запуске. Нет связи — берём копию и включаем режим «нет связи»
export async function loadModules() {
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

export function getModules() {
  return modules;
}

// Номер и название урока — из списка модулей
export function getLessonInfo(id) {
  for (const module of modules) {
    const info = module.lessons.find((lesson) => lesson.id === id);
    if (info) {
      return info;
    }
  }
  return undefined;
}

// Урок целиком. undefined — текста нет: в режиме «нет связи» урок не попал в копию
export async function loadLesson(id) {
  if (lessonCache[id]) {
    return lessonCache[id];
  }
  if (!offline) {
    try {
      lessonCache[id] = await api.getLesson(id);
      return lessonCache[id];
    } catch (error) {
      if (!api.isOffline(error)) {
        throw error; // 404 «Такого урока нет», 401 и прочее — пусть разбирается main.js
      }
      offline = true; // связь пропала посреди работы — дальше работаем с копией
    }
  }
  return copyLessons.find((lesson) => lesson.id === id);
}

// Выход: забыть всё, что пришло с сервера для этого ученика
export function clearData() {
  modules = [];
  lessonCache = {};
}
