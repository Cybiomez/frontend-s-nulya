// Урок 5.11: таймер «помидор» — 25 минут работы.
// Со списком дел не связан и ничего не экспортирует: main.js просто выполняет его — import "./timer.js".
const WORK_SECONDS = 25 * 60;

const display = document.querySelector(".timer__time");
const startButton = document.querySelector(".timer__start");
const resetButton = document.querySelector(".timer__reset");
const message = document.querySelector(".timer__message");

let secondsLeft = WORK_SECONDS;
let timerId = null; // номер от setInterval, пока таймер идёт; null — стоит

// 90 → "01:30"
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

function showTime() {
  display.textContent = formatTime(secondsLeft);
}

function stop() {
  clearInterval(timerId);
  timerId = null;
  startButton.textContent = "Старт";
}

function tick() {
  secondsLeft--;
  showTime();
  if (secondsLeft === 0) {
    stop();
    message.textContent = "Время вышло. Сделайте перерыв!";
  }
}

startButton.addEventListener("click", () => {
  if (timerId !== null) {
    stop(); // таймер идёт — значит, нажали «Пауза»
    return;
  }
  if (secondsLeft === 0) {
    secondsLeft = WORK_SECONDS; // после конца — новый круг
  }
  message.textContent = "";
  timerId = setInterval(tick, 1000);
  startButton.textContent = "Пауза";
});

resetButton.addEventListener("click", () => {
  stop();
  secondsLeft = WORK_SECONDS;
  message.textContent = "";
  showTime();
});

showTime();
