// Точка входа: тема и «маршрутизатор» — выбор страницы по адресу после #
import { setupTheme } from "./theme.js";
import { renderHome, renderLesson } from "./views.js";

const app = document.querySelector("#app");
const LESSON_PREFIX = "#/lessons/";

function route() {
  const hash = location.hash; // "#/lessons/4-3", "#/" или пустая строка
  if (hash.startsWith(LESSON_PREFIX)) {
    const id = hash.slice(LESSON_PREFIX.length); // "4-3"
    renderLesson(app, id);
  } else {
    renderHome(app);
  }
  window.scrollTo(0, 0);
}

setupTheme(document.querySelector(".theme-toggle"));
window.addEventListener("hashchange", route); // щёлкнули по ссылке «#/…» или нажали «Назад» в браузере
route(); // первая отрисовка — по адресу, с которым открыли страницу
