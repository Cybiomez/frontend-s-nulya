// Урок 5.5. Задание «Функции для списка уроков» — эталон.
// Запуск в терминале: node 5.5.js — шесть строк true и список уроков.

const lessons = [
  { number: "5.1", title: "JS в браузере и консоль", done: true },
  { number: "5.2", title: "Переменные, типы, операторы", done: true },
  { number: "5.3", title: "Условия и циклы", done: true },
  { number: "5.4", title: "Функции", done: true },
  { number: "5.5", title: "Массивы и объекты", done: false },
  { number: "5.6", title: "DOM", done: false },
  { number: "5.7", title: "События", done: false },
];

const doneCount = (list) => list.filter((lesson) => lesson.done).length;

const nextLesson = (list) => list.find((lesson) => !lesson.done);

function markDone(list, number) {
  return list.map((lesson) =>
    lesson.number === number ? { ...lesson, done: true } : lesson,
  );
}

console.log(doneCount(lessons) === 4);
console.log(nextLesson(lessons).number === "5.5");
const after = markDone(lessons, "5.5");
console.log(doneCount(after) === 5);
console.log(lessons[4].done === false);
console.log(nextLesson(after).number === "5.6");
console.log(nextLesson(markDone(markDone(after, "5.6"), "5.7")) === undefined);

const lines = lessons.map(
  (lesson) => `${lesson.done ? "✓" : "·"} ${lesson.number} ${lesson.title}`,
);
console.log(lines.join("\n"));
