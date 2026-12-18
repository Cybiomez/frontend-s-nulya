// Отрисовка: состояние, найденные города, погода, избранное. Данные не меняет — только показывает.
// Готовый модуль из стартового набора: разметки здесь много, а тема модуля 6 — данные
import { describeWeather } from "./weather-codes.js";

const status = document.querySelector(".status");
const cityList = document.querySelector(".cities");
const weather = document.querySelector(".weather");
const favoritesBox = document.querySelector(".favorites");
const favoritesList = document.querySelector(".favorites__list");

// Создать элемент с классом и текстом — помощник из урока 5.Д
function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function temp(value) {
  return `${Math.round(value)}°`;
}

// kind: "loading", "error", "empty" или "" — просто текст
export function showStatus(text, kind = "") {
  status.textContent = text;
  status.className = kind ? `status status--${kind}` : "status";
}

// Найденные города — кнопки; номер города в массиве — в data-index
export function renderCities(places) {
  cityList.replaceChildren();
  places.forEach((place, index) => {
    const button = el("button", "city", place.name);
    button.type = "button";
    button.dataset.index = index;
    button.append(el("span", "city__region", place.region));
    const item = el("li");
    item.append(button);
    cityList.append(item);
  });
}

export function clearWeather() {
  weather.replaceChildren();
}

function favButton(isFav) {
  const button = el("button", "fav-toggle", isFav ? "★ В избранном" : "☆ В избранное");
  button.type = "button";
  button.setAttribute("aria-pressed", String(isFav));
  return button;
}

function dayName(date, index) {
  if (index === 0) {
    return "Сегодня";
  }
  // "2026-12-04" → «пт, 4 дек.»; T00:00 — чтобы дата была местной, а не по Гринвичу
  return new Date(`${date}T00:00`).toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "short" });
}

function renderDays(daily) {
  const list = el("ol", "days");
  daily.time.forEach((date, index) => {
    const { text, icon } = describeWeather(daily.weather_code[index]);
    const day = el("li", "day");
    const iconEl = el("span", "day__icon", icon);
    iconEl.title = text;
    day.append(
      el("span", "day__name", dayName(date, index)),
      iconEl,
      el("span", "day__temp", `${temp(daily.temperature_2m_max[index])} / ${temp(daily.temperature_2m_min[index])}`),
      el("span", "day__rain", `осадки ${daily.precipitation_probability_max[index]}%`),
    );
    list.append(day);
  });
  return list;
}

// place — город { name, region, … }, data — ответ getForecast
export function renderWeather(place, data, isFav) {
  const now = data.current;
  const { text, icon } = describeWeather(now.weather_code);

  const head = el("div", "now__head");
  head.append(el("h2", "now__place", place.name), favButton(isFav), el("p", "now__region", place.region));

  const details = el("ul", "now__details");
  details.append(
    el("li", "", `Ветер ${Math.round(now.wind_speed_10m)} м/с`),
    el("li", "", `Влажность ${now.relative_humidity_2m}%`),
  );

  const card = el("article", "now");
  card.append(
    head,
    el("p", "now__temp", `${icon} ${temp(now.temperature_2m)}`),
    el("p", "now__desc", `${text}, ощущается как ${temp(now.apparent_temperature)}`),
    details,
  );

  weather.replaceChildren(card);
  // Прогноз по дням — только если его запросили (параметр daily, урок 6.10)
  if (data.daily) {
    weather.append(el("h2", "section-title", "Прогноз по дням"), renderDays(data.daily));
  }
}

// Только кнопка «в избранное» — без перерисовки всей погоды
export function updateFavButton(isFav) {
  const old = weather.querySelector(".fav-toggle");
  if (old) {
    old.replaceWith(favButton(isFav));
  }
}

export function renderFavorites(favorites) {
  favoritesBox.hidden = favorites.length === 0;
  favoritesList.replaceChildren();
  for (const place of favorites) {
    const open = el("button", "chip__open", place.name);
    open.type = "button";
    open.dataset.id = place.id;
    const remove = el("button", "chip__remove", "×");
    remove.type = "button";
    remove.dataset.id = place.id;
    remove.setAttribute("aria-label", `Убрать ${place.name} из избранного`);
    const chip = el("li", "chip");
    chip.append(open, remove);
    favoritesList.append(chip);
  }
}
