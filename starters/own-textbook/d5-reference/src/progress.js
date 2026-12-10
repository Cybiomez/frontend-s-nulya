// Отметки «пройдено» — в тех же ключах, что на официальном сайте учебника:
//   fsn:<id>.html      — массив галочек «Готово, когда», например [true, false, true]
//   fsn:done:<id>.html — true, когда отмечены все галочки урока
// Значения хранятся как JSON. В уроке 6.Д эти ключи поедут на сервер.

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function getChecks(id) {
  return read(`fsn:${id}.html`) || [];
}

export function saveChecks(id, checks) {
  localStorage.setItem(`fsn:${id}.html`, JSON.stringify(checks));
  const done = checks.length > 0 && checks.every((checked) => checked);
  localStorage.setItem(`fsn:done:${id}.html`, JSON.stringify(done));
}

export function isDone(id) {
  return read(`fsn:done:${id}.html`) === true;
}

// Последний открытый урок — свой ключ, не «fsn:»: это память этого браузера, на сервер в 6.Д он не поедет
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
