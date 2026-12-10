// Страница: нарисовать состояние и сообщить о действиях человека. Данные не загружает и не хранит.
// Готовый модуль из стартового набора: разметки здесь много, а тема модуля 7 — типы и устройство кода
import { describeWeather } from "./weather-codes.ts";
import type { AppState, DailyForecast, Forecast, Place } from "./types.ts";

// Что main.ts делает в ответ на действия человека
export type UiHandlers = {
  onSearch: (name: string) => void; // отправили форму поиска
  onChoose: (place: Place) => void; // выбрали город: в списке найденных или в избранном
  onToggleFavorite: () => void; // «☆ В избранное» у города на экране
  onRemoveFavorite: (place: Place) => void; // «×» в строке избранного
};

// Найти элемент или сразу упасть с понятной ошибкой — урок 7.4
function mustFind<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`На странице нет элемента ${selector}`);
  }
  return element;
}

const form = mustFind<HTMLFormElement>(".search");
const input = mustFind<HTMLInputElement>(".search__input");
const searchButton = mustFind<HTMLButtonElement>(".search .button");
const status = mustFind<HTMLParagraphElement>(".status");
const cityList = mustFind<HTMLUListElement>(".cities");
const weather = mustFind<HTMLElement>(".weather");
const favoritesBox = mustFind<HTMLElement>(".favorites");
const favoritesList = mustFind<HTMLUListElement>(".favorites__list");

// Последнее нарисованное состояние: по нему узнаём, по какому городу щёлкнули
let shown: AppState | null = null;

// Создать элемент с классом и текстом. Тип результата зависит от тега: el("button") — HTMLButtonElement
function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text = "",
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function temp(value: number): string {
  return `${Math.round(value)}°`;
}

function renderCities(places: Place[]): void {
  cityList.replaceChildren();
  places.forEach((place, index) => {
    const button = el("button", "city", place.name);
    button.type = "button";
    button.dataset.index = String(index);
    button.append(el("span", "city__region", place.region));
    const item = el("li");
    item.append(button);
    cityList.append(item);
  });
}

function favButton(isFav: boolean): HTMLButtonElement {
  const button = el("button", "fav-toggle", isFav ? "★ В избранном" : "☆ В избранное");
  button.type = "button";
  button.setAttribute("aria-pressed", String(isFav));
  return button;
}

function dayName(date: string, index: number): string {
  if (index === 0) {
    return "Сегодня";
  }
  // "2026-12-04" → «пт, 4 дек.»; T00:00 — чтобы дата была местной, а не по Гринвичу
  return new Date(`${date}T00:00`).toLocaleDateString("ru-RU", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function renderDays(daily: DailyForecast): HTMLOListElement {
  const list = el("ol", "days");
  daily.time.forEach((date, index) => {
    const { text, icon } = describeWeather(daily.weather_code[index]);
    const rain = daily.precipitation_probability_max[index];
    const iconEl = el("span", "day__icon", icon);
    iconEl.title = text;
    const day = el("li", "day");
    day.append(
      el("span", "day__name", dayName(date, index)),
      iconEl,
      el(
        "span",
        "day__temp",
        `${temp(daily.temperature_2m_max[index])} / ${temp(daily.temperature_2m_min[index])}`,
      ),
      el("span", "day__rain", rain === null ? "осадки —" : `осадки ${rain}%`),
    );
    list.append(day);
  });
  return list;
}

function renderWeather(place: Place, forecast: Forecast, isFav: boolean): void {
  const now = forecast.current;
  const { text, icon } = describeWeather(now.weather_code);

  const head = el("div", "now__head");
  head.append(
    el("h2", "now__place", place.name),
    favButton(isFav),
    el("p", "now__region", place.region),
  );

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

  weather.replaceChildren(
    card,
    el("h2", "section-title", "Прогноз по дням"),
    renderDays(forecast.daily),
  );
}

function renderFavorites(favorites: Place[]): void {
  favoritesBox.hidden = favorites.length === 0;
  favoritesList.replaceChildren();
  favorites.forEach((place, index) => {
    const open = el("button", "chip__open", place.name);
    open.type = "button";
    open.dataset.index = String(index);
    const remove = el("button", "chip__remove", "×");
    remove.type = "button";
    remove.dataset.index = String(index);
    remove.setAttribute("aria-label", `Убрать ${place.name} из избранного`);
    const chip = el("li", "chip");
    chip.append(open, remove);
    favoritesList.append(chip);
  });
}

// Вся страница — из состояния
export function render(state: AppState): void {
  shown = state;
  status.textContent = state.message;
  status.className = state.status ? `status status--${state.status}` : "status";
  searchButton.disabled = state.searching;
  renderCities(state.found);
  renderFavorites(state.favorites);

  const { current, forecast } = state;
  if (current && forecast) {
    const isFav = state.favorites.some((place) => place.id === current.id);
    renderWeather(current, forecast, isFav);
  } else {
    weather.replaceChildren();
  }
}

// Кнопка, по которой щёлкнули, и город по её номеру в нарисованном списке
function clickedPlace(
  event: MouseEvent,
  list: "found" | "favorites",
): { button: HTMLButtonElement; place: Place } | null {
  if (!(event.target instanceof Element) || !shown) {
    return null;
  }
  const button = event.target.closest<HTMLButtonElement>("button");
  const place = button ? shown[list][Number(button.dataset.index)] : undefined;
  return button && place ? { button, place } : null;
}

export function setupUi(handlers: UiHandlers): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handlers.onSearch(input.value.trim());
  });

  // Делегирование, урок 5.7: кнопки появляются и исчезают, слушаем весь список
  cityList.addEventListener("click", (event) => {
    const clicked = clickedPlace(event, "found");
    if (clicked) {
      handlers.onChoose(clicked.place);
    }
  });

  weather.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest(".fav-toggle")) {
      handlers.onToggleFavorite();
    }
  });

  favoritesList.addEventListener("click", (event) => {
    const clicked = clickedPlace(event, "favorites");
    if (!clicked) {
      return;
    }
    if (clicked.button.classList.contains("chip__remove")) {
      handlers.onRemoveFavorite(clicked.place);
    } else {
      handlers.onChoose(clicked.place);
    }
  });
}
