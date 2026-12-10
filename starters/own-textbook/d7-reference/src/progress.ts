// Отметки «пройдено». Ключи — те же, что в 5.Д и на официальном сайте:
//   fsn:<id>.html      — массив галочек «Готово, когда», например [true, false, true]
//   fsn:done:<id>.html — true, когда отмечены все галочки урока
// Главная копия отметок — на сервере. В localStorage — их зеркало: из него views.ts читает сразу, без ожидания.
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
import type { LessonInfo, OkResponse, Progress } from "./types.ts";

function checksKey(id: string): `fsn:${string}` {
  return `fsn:${id}.html`;
}

function doneKey(id: string): `fsn:${string}` {
  return `fsn:done:${id}.html`;
}

function isBooleanArray(value: unknown): value is boolean[] {
  return Array.isArray(value) && value.every((item) => typeof item === "boolean");
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

// Стереть зеркало: при выходе и перед тем, как записать отметки с сервера
export function clearLocalProgress(): void {
  for (const key of progressKeys()) {
    remove(key);
  }
}

// Забрать все отметки с сервера и положить в зеркало
export async function pullProgress(): Promise<void> {
  const all = await api.getProgress(); // { "fsn:2-3.html": [true, true], "fsn:done:2-3.html": true, … }
  clearLocalProgress();
  for (const [key, value] of Object.entries(all)) {
    if (isProgressKey(key)) {
      writeJSON(key, value);
    }
  }
}

export function getChecks(id: string): boolean[] {
  return readJSON(checksKey(id), isBooleanArray) ?? [];
}

export function isDone(id: string): boolean {
  return readJSON(doneKey(id), isBoolean) === true;
}

// Очередь отправок: каждая следующая ждёт предыдущую. Без неё быстрые щелчки уходят на сервер
// одновременно, приходят в случайном порядке — и последней может записаться старая отметка
let queue: Promise<unknown> = Promise.resolve();

// Сохранить галочки: сразу в зеркало, затем на сервер.
// online = false — режим «нет связи»: только в этом браузере.
// Возвращает промис: ошибку отправки разбирает тот, кто вызвал
export function saveChecks(id: string, checks: boolean[], online: boolean): Promise<unknown> {
  const done = checks.length > 0 && checks.every((checked) => checked);
  writeJSON(checksKey(id), checks);
  writeJSON(doneKey(id), done);
  if (!online) {
    return Promise.resolve();
  }
  const changes: Progress = { [checksKey(id)]: checks, [doneKey(id)]: done };
  const request: Promise<OkResponse> = queue.then(() => api.saveProgress(changes));
  queue = request.catch(() => {}); // ошибка одной отправки не должна останавливать следующие
  return request;
}

// Последний открытый урок — свой ключ, не «fsn:»: это память этого браузера, на сервер он не едет
export function getLast(): string | null {
  return readText("my:last");
}

export function setLast(id: string): void {
  writeText("my:last", id);
}

// Сколько уроков из списка пройдено
export function countDone(lessons: LessonInfo[]): number {
  return lessons.filter((lesson) => isDone(lesson.id)).length;
}
