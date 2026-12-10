// Урок 6.3: загрузка, ошибки, пустые состояния
const form = document.querySelector(".controls");
const select = document.querySelector("#scenario");
const button = form.querySelector("button");
const status = document.querySelector(".status");
const results = document.querySelector(".results");

const TIMEOUT = 4000; // сколько ждать ответа, миллисекунд

// Готово: нарисовать список товаров { title, price }
function renderProducts(products) {
  results.replaceChildren();
  for (const product of products) {
    const item = document.createElement("li");
    item.textContent = `${product.title} — $${product.price}`;
    results.append(item);
  }
}

// Запрос, который считает ошибкой и «нет связи», и плохой статус, и слишком долгое ожидание
async function getJSON(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) {
    throw new Error(`Сервер ответил ошибкой ${response.status}`);
  }
  return response.json();
}

// Понятный человеку текст вместо технической ошибки
function errorText(error) {
  if (error.name === "TimeoutError") {
    return `Сервер не ответил за ${TIMEOUT / 1000} секунды. Попробуйте ещё раз.`;
  }
  if (error.name === "TypeError") {
    return "Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.";
  }
  return error.message;
}

function showStatus(text, kind) {
  status.textContent = text;
  status.className = `status status--${kind}`;
}

async function load(url) {
  button.disabled = true;
  results.replaceChildren();
  showStatus("Загрузка…", "loading");
  try {
    const data = await getJSON(url);
    if (data.products.length === 0) {
      showStatus("Ничего не нашлось.", "empty");
      return;
    }
    renderProducts(data.products);
    showStatus(`Загружено товаров: ${data.products.length}`, "ok");
  } catch (error) {
    console.error(error); // подробности — для разработчика, в консоль
    showStatus(errorText(error), "error");
  } finally {
    button.disabled = false; // выполняется всегда: и после успеха, и после ошибки, и после return
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  load(select.value);
});
