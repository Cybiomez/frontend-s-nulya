// Урок 5.3. Задание «Правильные окончания» — эталон.
// Запуск в терминале: node 5.3.js

for (let i = 1; i <= 25; i++) {
  const lastDigit = i % 10;
  const lastTwo = i % 100;
  let word;

  if (lastTwo >= 11 && lastTwo <= 14) {
    word = "уроков";
  } else if (lastDigit === 1) {
    word = "урок";
  } else if (lastDigit >= 2 && lastDigit <= 4) {
    word = "урока";
  } else {
    word = "уроков";
  }

  console.log(`${i} ${word}`);
}
