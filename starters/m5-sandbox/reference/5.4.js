// Урок 5.4. Задание «Функции прогресса» — эталон.
// Запуск в терминале: node 5.4.js — все строки должны быть true.

function percent(done, total) {
  return Math.round((done / total) * 100);
}

function pluralize(n) {
  const lastDigit = n % 10;
  const lastTwo = n % 100;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return "уроков";
  }
  if (lastDigit === 1) {
    return "урок";
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return "урока";
  }
  return "уроков";
}

function progressText(done, total, minutesPerLesson) {
  const lessonsLeft = total - done;
  const minutesLeft = lessonsLeft * minutesPerLesson;
  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;

  return `Пройдено ${done} из ${total} (${percent(done, total)}%). Осталось ${lessonsLeft} ${pluralize(lessonsLeft)} — примерно ${hours} ч ${minutes} мин.`;
}

console.log(pluralize(1) === "урок");
console.log(pluralize(3) === "урока");
console.log(pluralize(11) === "уроков");
console.log(pluralize(22) === "урока");
console.log(pluralize(111) === "уроков");
console.log(
  progressText(4, 11, 30) ===
    "Пройдено 4 из 11 (36%). Осталось 7 уроков — примерно 3 ч 30 мин.",
);
console.log(
  progressText(9, 11, 30) ===
    "Пройдено 9 из 11 (82%). Осталось 2 урока — примерно 1 ч 0 мин.",
);
