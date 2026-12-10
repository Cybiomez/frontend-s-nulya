// Поиск города — урок 7.4. Всё в одном файле: в уроке 7.5 разложим его по модулям
import "./style.css";

// ---------- Типы ----------

type Place = {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

type StatusKind = "loading" | "error" | "empty" | "";

// ---------- Элементы страницы ----------

// Найти элемент или сразу упасть с понятной ошибкой
function mustFind<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`На странице нет элемента ${selector}`);
  }
  return element;
}

const form = mustFind<HTMLFormElement>(".search");
const input = mustFind<HTMLInputElement>(".search__input");
const button = mustFind<HTMLButtonElement>(".search .button");
const status = mustFind<HTMLParagraphElement>(".status");
const cityList = mustFind<HTMLUListElement>(".cities");
const result = mustFind<HTMLParagraphElement>(".result");

// ---------- Запросы к Open-Meteo ----------

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

// Ответ сервера — unknown: что пришло на самом деле, проверим сами
async function getJSON(url: string): Promise<unknown> {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) {
    throw new Error(`Сервер погоды ответил ошибкой ${response.status}`);
  }
  return response.json();
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// Граница с чужим API: на входе unknown, на выходе — наше «место» или ошибка
function toPlace(city: unknown): Place {
  if (
    !isObject(city) ||
    typeof city.id !== "number" ||
    typeof city.name !== "string" ||
    typeof city.latitude !== "number" ||
    typeof city.longitude !== "number"
  ) {
    throw new Error("Геокодер прислал непонятный ответ");
  }
  const region = [city.admin1, city.country].filter((part) => typeof part === "string").join(", ");
  return {
    id: city.id,
    name: city.name,
    region,
    latitude: city.latitude,
    longitude: city.longitude,
  };
}

async function searchCities(name: string): Promise<Place[]> {
  const params = new URLSearchParams({ name, count: "5", language: "ru", format: "json" });
  const data = await getJSON(`${GEO_URL}?${params}`);
  if (!isObject(data)) {
    throw new Error("Геокодер прислал непонятный ответ");
  }
  if (data.results === undefined) {
    return []; // ничего не нашлось — поля results нет совсем
  }
  if (!Array.isArray(data.results)) {
    throw new Error("Геокодер прислал непонятный ответ");
  }
  return data.results.map(toPlace);
}

async function getTemperature(place: Place): Promise<number> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: "temperature_2m",
  });
  const data = await getJSON(`${FORECAST_URL}?${params}`);
  if (
    !isObject(data) ||
    !isObject(data.current) ||
    typeof data.current.temperature_2m !== "number"
  ) {
    throw new Error("Сервер погоды прислал непонятный ответ");
  }
  return data.current.temperature_2m;
}

// ---------- Отрисовка ----------

function showStatus(text: string, kind: StatusKind = ""): void {
  status.textContent = text;
  status.className = kind ? `status status--${kind}` : "status";
}

function renderCities(places: Place[]): void {
  cityList.replaceChildren();
  places.forEach((place, index) => {
    const cityButton = document.createElement("button");
    cityButton.type = "button";
    cityButton.className = "city";
    cityButton.dataset.index = String(index);
    cityButton.textContent = place.name;
    const region = document.createElement("span");
    region.className = "city__region";
    region.textContent = place.region;
    cityButton.append(region);
    const item = document.createElement("li");
    item.append(cityButton);
    cityList.append(item);
  });
}

// Ошибка в catch — unknown: бросить можно что угодно, не только Error
function errorText(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Что-то пошло не так. Попробуйте ещё раз.";
  }
  if (error.name === "TimeoutError") {
    return "Сервер погоды долго не отвечает. Попробуйте ещё раз.";
  }
  if (error.name === "TypeError") {
    return "Нет связи с сервером погоды. Проверьте интернет.";
  }
  return error.message;
}

// ---------- Действия ----------

let found: Place[] = []; // города из последнего поиска

async function search(name: string): Promise<void> {
  button.disabled = true;
  renderCities([]);
  result.textContent = "";
  showStatus("Ищем город…", "loading");
  try {
    found = await searchCities(name);
    if (found.length === 0) {
      showStatus(`Город «${name}» не найден. Проверьте, нет ли опечатки.`, "empty");
      return;
    }
    showStatus("Выберите город:");
    renderCities(found);
  } catch (error) {
    console.error(error);
    showStatus(errorText(error), "error");
  } finally {
    button.disabled = false;
  }
}

async function showTemperature(place: Place): Promise<void> {
  renderCities([]);
  showStatus(`Загружаем погоду: ${place.name}…`, "loading");
  try {
    const temperature = await getTemperature(place);
    showStatus("");
    result.textContent = `${place.name}: ${Math.round(temperature)}°`;
  } catch (error) {
    console.error(error);
    showStatus(errorText(error), "error");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  search(input.value.trim());
});

cityList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }
  const cityButton = event.target.closest<HTMLButtonElement>(".city");
  if (cityButton) {
    showTemperature(found[Number(cityButton.dataset.index)]);
  }
});
