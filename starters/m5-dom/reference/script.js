// Данные: уроки модуля 5. Отметка done — пройден урок или нет.
const lessons = [
  { number: "5.1", title: "JS в браузере и консоль", done: true },
  { number: "5.2", title: "Переменные, типы, операторы", done: true },
  { number: "5.3", title: "Условия и циклы", done: true },
  { number: "5.4", title: "Функции", done: true },
  { number: "5.5", title: "Массивы и объекты", done: true },
  { number: "5.6", title: "DOM", done: false },
  { number: "5.7", title: "События", done: false },
  { number: "5.8", title: "Отладка", done: false },
  { number: "5.9", title: "localStorage и «Список дел»", done: false },
  { number: "5.10", title: "Модули ES и Vite", done: false },
  { number: "5.11", title: "Шаблоны, окна и таймеры", done: false },
];

// ===== Урок 5.6: элементы страницы =====

const currentTitle = document.querySelector(".current__title");
currentTitle.textContent = "5.6 DOM — в процессе";

const currentCard = document.querySelector(".current");
currentCard.classList.add("current--highlight");

const currentLink = document.querySelector(".current__link");
currentLink.href = "https://doka.guide/js/query-selector/";
currentLink.setAttribute("target", "_blank");
currentCard.dataset.lesson = "5.6";

const lessonsList = document.querySelector(".lessons");

function createLessonElement(lesson) {
  const item = document.createElement("li");
  item.className = "lesson";
  item.dataset.number = lesson.number;
  if (lesson.done) {
    item.classList.add("lesson--done");
  }

  const number = document.createElement("span");
  number.className = "lesson__number";
  number.textContent = lesson.number;

  const title = document.createElement("span");
  title.className = "lesson__title";
  title.textContent = lesson.title;

  item.append(number, title);
  return item;
}

function renderLessons() {
  lessonsList.replaceChildren();
  for (const lesson of lessons) {
    lessonsList.append(createLessonElement(lesson));
  }
}

function renderProgress() {
  const doneCount = lessons.filter((lesson) => lesson.done).length;
  document.querySelector(".progress-count").textContent = doneCount;
  document.querySelector(".progress-total").textContent = lessons.length;
}

renderLessons();
renderProgress();

// ===== Урок 5.7: события =====

currentCard.addEventListener("click", () => {
  currentCard.classList.toggle("current--highlight");
});

// Один обработчик на весь список — делегирование
lessonsList.addEventListener("click", (event) => {
  const item = event.target.closest(".lesson");
  if (!item) {
    return;
  }

  const lesson = lessons.find((entry) => entry.number === item.dataset.number);
  lesson.done = !lesson.done;

  renderLessons();
  renderProgress();
});

const noteInput = document.querySelector(".note-form__input");
const noteCounter = document.querySelector(".note-form__counter");
const noteHint = document.querySelector(".note-form__hint");

noteInput.addEventListener("input", () => {
  const length = noteInput.value.length;
  noteCounter.textContent = length;
  noteHint.classList.toggle("note-form__hint--limit", length >= 70);
});

const noteForm = document.querySelector(".note-form");
const notesList = document.querySelector(".notes");

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = noteInput.value.trim();
  if (text === "") {
    return;
  }

  const note = document.createElement("li");
  note.textContent = text;
  notesList.append(note);

  noteForm.reset();
  noteCounter.textContent = 0;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    noteForm.reset();
    noteCounter.textContent = 0;
    noteInput.blur();
  }

  if (event.ctrlKey && event.code === "KeyK") {
    event.preventDefault();
    noteInput.focus();
  }
});
