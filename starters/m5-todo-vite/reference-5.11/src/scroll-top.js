// Урок 5.11: кнопка «Наверх» видна, когда страницу прокрутили дальше 300 пикселей.
const toTop = document.querySelector(".to-top");

window.addEventListener("scroll", () => {
  toTop.hidden = window.scrollY < 300;
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
