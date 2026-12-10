// Отметки «пройдено». Ключи — те же, что в 5.Д и на официальном сайте:
//   fsn:<id>.html      — массив галочек «Готово, когда», например [true, false, true]
//   fsn:done:<id>.html — true, когда отмечены все галочки урока
// Главная копия отметок — на сервере, в localStorage — их зеркало.
// С 8.Д функции чтения получают снимок progress параметром, а не читают localStorage сами.
// В 9.Д снимок живёт в кэше TanStack Query (queries.ts), а откат неудачной отметки — rollbackLocal
import * as api from "./api.ts";
import {
  isProgressKey,
  progressKeys,
  readJSON,
  readText,
  remove,
  writeJSON,
  writeText,
} from "./storage.ts";
import type { LessonInfo, Module, OkResponse, Progress } from "./types.ts";

function checksKey(id: string): `fsn:${string}` {
  return `fsn:${id}.html`;
}

function doneKey(id: string): `fsn:${string}` {
  return `fsn:done:${id}.html`;
}

function isBooleanArray(value: unknown): value is boolean[] {
  return Array.isArray(value) && value.every((item) => typeof item === "boolean");
}

function isProgressValue(value: unknown): value is boolean | boolean[] {
  return typeof value === "boolean" || isBooleanArray(value);
}

// Стереть зеркало: при выходе и перед тем, как записать отметки с сервера
export function clearLocalProgress(): void {
  for (const key of progressKeys()) {
    remove(key);
  }
}

// Все отметки из зеркала одним объектом — снимок для состояния React
export function readLocalProgress(): Progress {
  const progress: Progress = {};
  for (const key of progressKeys()) {
    const value = readJSON(key, isProgressValue);
    if (value !== null) {
      progress[key] = value;
    }
  }
  return progress;
}

// Забрать все отметки с сервера, положить в зеркало и вернуть снимок
export async function pullProgress(): Promise<Progress> {
  const all = await api.getProgress(); // { "fsn:2-3.html": [true, true], "fsn:done:2-3.html": true, … }
  clearLocalProgress();
  for (const [key, value] of Object.entries(all)) {
    if (isProgressKey(key)) {
      writeJSON(key, value);
    }
  }
  return readLocalProgress();
}

export function getChecks(progress: Progress, id: string): boolean[] {
  const value = progress[checksKey(id)];
  return isBooleanArray(value) ? value : [];
}

export function isDone(progress: Progress, id: string): boolean {
  return progress[doneKey(id)] === true;
}

// Сколько уроков из списка пройдено
export function countDone(progress: Progress, lessons: LessonInfo[]): number {
  return lessons.filter((lesson) => isDone(progress, lesson.id)).length;
}

// Процент: 0, когда считать не из чего (у модуля ещё нет уроков) — а не NaN от деления на ноль
export function percent(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

export type Summary = {
  done: number; // пройдено уроков основного пути
  total: number;
  percent: number;
  extraDone: number; // необязательные уроки линии «Свой учебник» — отдельно, в процент не входят
  extraTotal: number;
};

// Сводка для главной: сколько пройдено по основному пути и по необязательным урокам. Урок 10.Д
export function summarize(modules: Module[], progress: Progress): Summary {
  const all = modules.flatMap((module) => module.lessons);
  const main = all.filter((lesson) => !lesson.optional);
  const extra = all.filter((lesson) => lesson.optional);
  const done = countDone(progress, main);
  return {
    done,
    total: main.length,
    percent: percent(done, main.length),
    extraDone: countDone(progress, extra),
    extraTotal: extra.length,
  };
}

// Что поменять, когда в уроке щёлкнули галочку: сами галочки и «пройден ли урок целиком»
export function checksChanges(id: string, checks: boolean[]): Progress {
  const done = checks.length > 0 && checks.every((checked) => checked);
  return { [checksKey(id)]: checks, [doneKey(id)]: done };
}

// Очередь отправок: каждая следующая ждёт предыдущую. Без неё быстрые щелчки уходят на сервер
// одновременно, приходят в случайном порядке — и последней может записаться старая отметка
let queue: Promise<unknown> = Promise.resolve();

// Сохранить изменения: сразу в зеркало, затем на сервер.
// online = false — режим «нет связи»: только в этом браузере.
// Возвращает промис: ошибку отправки разбирает тот, кто вызвал
export function saveChanges(changes: Progress, online: boolean): Promise<unknown> {
  for (const [key, value] of Object.entries(changes)) {
    if (isProgressKey(key)) {
      writeJSON(key, value);
    }
  }
  if (!online) {
    return Promise.resolve();
  }
  const request: Promise<OkResponse> = queue.then(() => api.saveProgress(changes));
  queue = request.catch(() => {}); // ошибка одной отправки не должна останавливать следующие
  return request;
}

// Отметка не сохранилась на сервере — вернуть в зеркале прежние значения этих ключей
export function rollbackLocal(changes: Progress, previous: Progress): void {
  for (const key of Object.keys(changes)) {
    if (!isProgressKey(key)) {
      continue;
    }
    const value = previous[key];
    if (value === undefined) {
      remove(key);
    } else {
      writeJSON(key, value);
    }
  }
}

// Выход или «сеанс закончился»: всё, что осталось от прошлого ученика, — забыть
export function forgetLocal(): void {
  clearLocalProgress();
  remove("my:name");
}

// Последний открытый урок — свой ключ, не «fsn:»: это память этого браузера, на сервер он не едет
export function getLast(): string | null {
  return readText("my:last");
}

export function setLast(id: string): void {
  writeText("my:last", id);
}
