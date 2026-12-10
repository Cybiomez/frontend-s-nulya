// Урок 6.3: загрузка, ошибки, пустые состояния
const form = document.querySelector(".controls");
const select = document.querySelector("#scenario");
const status = document.querySelector(".status");
const results = document.querySelector(".results");

// Готово: нарисовать список товаров { title, price }
function renderProducts(products) {
  results.replaceChildren();
  for (const product of products) {
    const item = document.createElement("li");
    item.textContent = `${product.title} — $${product.price}`;
    results.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // Ваш код: загрузить адрес select.value и показать результат
  console.log("Загрузить:", select.value);
});
