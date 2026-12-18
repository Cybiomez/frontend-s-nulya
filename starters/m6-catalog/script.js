// Уроки 6.8 и 6.9: список с сервера — страницы, фильтр, сортировка, поиск, кэш
const queryInput = document.querySelector("#query");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const status = document.querySelector(".status");
const list = document.querySelector(".products");
const pager = document.querySelector(".pager");
const prevButton = document.querySelector(".pager__prev");
const nextButton = document.querySelector(".pager__next");
const pagerInfo = document.querySelector(".pager__info");

// Готово: карточка товара { title, price, thumbnail, category, rating }
function createCard(product) {
  const item = document.createElement("li");
  item.className = "card";

  const image = document.createElement("img");
  image.className = "card__image";
  image.src = product.thumbnail;
  image.alt = "";
  image.loading = "lazy";

  const title = document.createElement("h2");
  title.className = "card__title";
  title.textContent = product.title;

  const meta = document.createElement("p");
  meta.className = "card__meta";
  const price = document.createElement("span");
  price.className = "card__price";
  price.textContent = `$${product.price}`;
  const rating = document.createElement("span");
  rating.textContent = `★ ${product.rating}`;
  meta.append(price, rating);

  item.append(image, title, meta);
  return item;
}

// Ваш код — ниже
