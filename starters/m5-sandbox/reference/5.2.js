// Урок 5.2. Задание «Счётчик прогресса» — эталон.
// Запуск в терминале: node 5.2.js

const totalLessons = 11;
let lessonsDone = 4;
const minutesPerLesson = 30;

const lessonsLeft = totalLessons - lessonsDone;
const percent = Math.round((lessonsDone / totalLessons) * 100);
const minutesLeft = lessonsLeft * minutesPerLesson;
const hours = Math.floor(minutesLeft / 60);
const minutes = minutesLeft % 60;
const isHalfDone = lessonsDone >= totalLessons / 2;

console.log(
  `Пройдено ${lessonsDone} из ${totalLessons} (${percent}%). Осталось ${lessonsLeft} уроков — примерно ${hours} ч ${minutes} мин.`,
);
console.log(`Половина модуля позади: ${isHalfDone}`);
