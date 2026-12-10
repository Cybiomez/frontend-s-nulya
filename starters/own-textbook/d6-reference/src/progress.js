// Отметки «пройдено». Ключи — те же, что в 5.Д и на официальном сайте:
//   fsn:<id>.html      — массив галочек «Готово, когда», например [true, false, true]
//   fsn:done:<id>.html — true, когда отмечены все галочки урока
// Главная копия отметок — на сервере. В localStorage — их зеркало: из него views.js читает сразу, без ожидания.
import * as api from "./api.js";

const PREFIX = "fsn:";

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

// Все свои ключи fsn:* в этом браузере
function localKeys() {
  return Object.keys(localStorage).filter((key) => key.startsWith(PREFIX));
}

// Стереть зеркало: при выходе и перед тем, как записать отметки с сервера
export function clearLocalProgress() {
  for (const key of localKeys()) {
    localStorage.removeItem(key);
  }
}

// Забрать все отметки с сервера и положить в зеркало
export async function pullProgress() {
  const all = await api.getProgress(); // { "fsn:2-3.html": [true, true], "fsn:done:2-3.html": true, … }
  clearLocalProgress();
  for (const [key, value] of Object.entries(all)) {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

export function getChecks(id) {
  return read(`fsn:${id}.html`) || [];
}

// Очередь отправок: каждая следующая ждёт предыдущую. Без неё быстрые щелчки уходят на сервер
// одновременно, приходят в случайном порядке — и последней может записаться старая отметка
let queue = Promise.resolve();

// Сохранить галочки: сразу в зеркало, затем на сервер.
// online = false — режим «нет связи»: только в этом браузере.
// Возвращает промис: ошибку отправки разбирает тот, кто вызвал
export function saveChecks(id, checks, online) {
  const done = checks.length > 0 && checks.every((checked) => checked);
  const changes = {
    [`fsn:${id}.html`]: checks,
    [`fsn:done:${id}.html`]: done,
  };
  for (const [key, value] of Object.entries(changes)) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  if (!online) {
    return Promise.resolve();
  }
  const request = queue.then(() => api.saveProgress(changes));
  queue = request.catch(() => {}); // ошибка одной отправки не должна останавливать следующие
  return request;
}

export function isDone(id) {
  return read(`fsn:done:${id}.html`) === true;
}

// Последний открытый урок — свой ключ, не «fsn:»: это память этого браузера, на сервер он не едет
const LAST_KEY = "my:last";

export function getLast() {
  return localStorage.getItem(LAST_KEY);
}

export function setLast(id) {
  localStorage.setItem(LAST_KEY, id);
}

// Сколько уроков из списка пройдено
export function countDone(lessons) {
  return lessons.filter((lesson) => isDone(lesson.id)).length;
}
