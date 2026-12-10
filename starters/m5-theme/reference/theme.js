// Переключатель темы: урок 5.7 (кнопка) и урок 5.9 (запомнить выбор).
const themeButton = document.querySelector(".theme-toggle");
const root = document.documentElement;

// Урок 5.9: при загрузке страницы вернуть сохранённый выбор
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

// Сейчас тёмная тема? Выбранная кнопкой важнее системной.
function isDark() {
  if (root.dataset.theme) {
    return root.dataset.theme === "dark";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

themeButton.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme); // урок 5.9
});
