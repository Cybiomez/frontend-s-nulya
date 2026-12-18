// Эталон после урока 6.8: список с сервера — страницы, фильтр по категории, сортировка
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

const API = "https://dummyjson.com/products";
const PAGE_SIZE = 12;
const FIELDS = "title,price,thumbnail,category,rating"; // только нужные поля — ответ меньше

// Всё, что выбрал человек, — в одном объекте. Любое действие меняет его и вызывает loadProducts()
const state = { query: "", category: "", sort: "", page: 1 }; // query — поиск, он появится в уроке 6.9

// Адрес запроса по состоянию
function buildUrl({ category, sort, page }) {
  const params = new URLSearchParams({ limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, select: FIELDS });
  if (sort) {
    const [sortBy, order] = sort.split("-"); // "price-asc" → "price" и "asc"
    params.set("sortBy", sortBy);
    params.set("order", order);
  }
  if (category) {
    return `${API}/category/${encodeURIComponent(category)}?${params}`;
  }
  return `${API}?${params}`;
}

function showStatus(text, isError = false) {
  status.textContent = text;
  status.classList.toggle("status--error", isError);
}

function renderPager(total) {
  const pages = Math.ceil(total / PAGE_SIZE);
  pager.hidden = pages <= 1;
  pagerInfo.textContent = `Страница ${state.page} из ${pages}`;
  prevButton.disabled = state.page <= 1;
  nextButton.disabled = state.page >= pages;
}

function render(data) {
  list.replaceChildren(...data.products.map(createCard));
  const from = data.skip + 1;
  const to = data.skip + data.products.length;
  showStatus(`Товары ${from}–${to} из ${data.total}`);
  renderPager(data.total);
}

async function loadProducts() {
  showStatus("Загрузка…");
  try {
    const response = await fetch(buildUrl(state));
    if (!response.ok) {
      throw new Error(`Сервер ответил ошибкой ${response.status}`);
    }
    render(await response.json());
  } catch (error) {
    console.error(error);
    showStatus("Не удалось загрузить товары. Проверьте интернет и попробуйте ещё раз.", true);
  }
}

async function loadCategories() {
  try {
    const response = await fetch(`${API}/categories`);
    const categories = await response.json(); // [{ slug: "smartphones", name: "Smartphones", … }]
    for (const category of categories) {
      // new Option(текст, значение) — короткий способ создать <option>
      categorySelect.append(new Option(category.name, category.slug));
    }
  } catch (error) {
    console.error(error); // без списка категорий каталог всё равно работает
  }
}

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  state.page = 1; // при любой смене фильтра — с первой страницы
  loadProducts();
});

// Сортировка работает и внутри категории — категорию не сбрасываем
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  state.page = 1;
  loadProducts();
});

prevButton.addEventListener("click", () => {
  state.page -= 1;
  loadProducts();
});

nextButton.addEventListener("click", () => {
  state.page += 1;
  loadProducts();
});

loadCategories();
loadProducts();
