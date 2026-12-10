// Переключатель темы — как на личном сайте в уроках 5.7 и 5.9
const root = document.documentElement;

function isDark() {
  if (root.dataset.theme) {
    return root.dataset.theme === "dark";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function setupTheme(button) {
  const saved = localStorage.getItem("theme");
  if (saved) {
    root.dataset.theme = saved;
  }
  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });
}
