// Эталон после урока 6.9: страницы, фильтр, сортировка, поиск с debounce, отмена запросов, кэш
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
const state = { query: "", category: "", sort: "", page: 1 };
let controller = null; // AbortController текущего запроса
const cache = new Map(); // адрес → ответ сервера: уже открытые и заранее загруженные страницы

// Адрес запроса по состоянию. Поиск и категорию DummyJSON вместе не умеет: при поиске категория не учитывается
function buildUrl({ query, category, sort, page }) {
  const params = new URLSearchParams({ limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, select: FIELDS });
  if (sort) {
    const [sortBy, order] = sort.split("-"); // "price-asc" → "price" и "asc"
    params.set("sortBy", sortBy);
    params.set("order", order);
  }
  if (query) {
    params.set("q", query);
    return `${API}/search?${params}`;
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
  list.removeAttribute("aria-busy");
  renderPager(data.total);
  if (data.total === 0) {
    showStatus(state.query ? `По запросу «${state.query}» ничего не нашлось.` : "В этой категории пусто.");
  } else {
    const from = data.skip + 1;
    const to = data.skip + data.products.length;
    showStatus(`Товары ${from}–${to} из ${data.total}`);
  }
  prefetchNext(data.total); // заодно — следующую страницу заранее
}

// Следующая страница — в кэш, пока человек смотрит эту. Без signal: новый запрос её не отменяет
async function prefetchNext(total) {
  const url = buildUrl({ ...state, page: state.page + 1 });
  if (state.page * PAGE_SIZE >= total || cache.has(url)) {
    return; // следующей страницы нет или она уже в кэше
  }
  try {
    const response = await fetch(url);
    if (response.ok) {
      cache.set(url, await response.json());
    }
  } catch {
    // не вышло заранее — загрузим по щелчку, как обычно
  }
}

async function loadProducts() {
  // Предыдущий запрос ещё идёт? Отменяем: его ответ уже не нужен и не должен перебить новый
  if (controller) {
    controller.abort();
  }
  const url = buildUrl(state);
  if (cache.has(url)) {
    render(cache.get(url)); // эту страницу уже загружали — без запроса
    return;
  }
  controller = new AbortController();
  list.setAttribute("aria-busy", "true");
  showStatus("Загрузка…");
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Сервер ответил ошибкой ${response.status}`);
    }
    const data = await response.json();
    cache.set(url, data);
    render(data);
  } catch (error) {
    if (error.name === "AbortError") {
      return; // отменили сами, потому что начался новый запрос, — это не ошибка
    }
    console.error(error);
    list.removeAttribute("aria-busy");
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

// Отложить вызов: пока функцию дёргают чаще, чем раз в delay миллисекунд, она не выполняется
function debounce(fn, delay) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, delay);
  };
}

const searchLater = debounce(() => {
  state.query = queryInput.value.trim();
  if (state.query) {
    state.category = ""; // поиск и категория вместе не работают — категорию сбрасываем
    categorySelect.value = "";
  }
  state.page = 1;
  loadProducts();
}, 400);

queryInput.addEventListener("input", searchLater);

// Сортировка работает и с поиском, и с категорией — их не сбрасываем
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  state.page = 1;
  loadProducts();
});

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  state.query = "";
  queryInput.value = ""; // категория и поиск вместе не работают — поиск сбрасываем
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

// Enter в поле поиска не должен перезагружать страницу
document.querySelector(".filters").addEventListener("submit", (event) => event.preventDefault());

loadCategories();
loadProducts();
