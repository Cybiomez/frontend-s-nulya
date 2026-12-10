// Страница: нарисовать состояние и сообщить о действиях человека. Данные не загружает и не хранит
import { ApiError } from "./api.ts";
import type { AppState, Place } from "./types.ts";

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
const recentBox = mustFind<HTMLElement>(".recent");
const recentList = mustFind<HTMLUListElement>(".recent__list");
const result = mustFind<HTMLParagraphElement>(".result");

let shown: AppState | null = null; // последнее нарисованное состояние — по нему узнаём, какой город выбран

function cityButton(place: Place, index: number): HTMLLIElement {
  const buttonEl = document.createElement("button");
  buttonEl.type = "button";
  buttonEl.className = "city";
  buttonEl.dataset.index = String(index);
  buttonEl.textContent = place.name;
  const region = document.createElement("span");
  region.className = "city__region";
  region.textContent = place.region;
  buttonEl.append(region);
  const item = document.createElement("li");
  item.append(buttonEl);
  return item;
}

function recentButton(place: Place, index: number): HTMLLIElement {
  const buttonEl = document.createElement("button");
  buttonEl.type = "button";
  buttonEl.className = "chip";
  buttonEl.dataset.index = String(index);
  buttonEl.textContent = place.name;
  const item = document.createElement("li");
  item.append(buttonEl);
  return item;
}

// Вся страница — из состояния. Никаких «а что там было раньше»
export function render(state: AppState): void {
  shown = state;
  status.textContent = state.message;
  status.className = state.status ? `status status--${state.status}` : "status";
  button.disabled = state.searching;
  cityList.replaceChildren(...state.found.map(cityButton));
  recentBox.hidden = state.recent.length === 0;
  recentList.replaceChildren(...state.recent.map(recentButton));
  result.textContent =
    state.selected && state.temperature !== null
      ? `${state.selected.name}: ${Math.round(state.temperature)}°`
      : "";
}

// Понятный текст ошибки для человека
export function errorText(error: unknown): string {
  if (error instanceof ApiError && error.status === 429) {
    return "Слишком много запросов к серверу погоды. Подождите минуту.";
  }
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

export type UiHandlers = {
  onSearch: (name: string) => void;
  onChoose: (place: Place) => void;
};

// Номер кнопки в списке → город из нарисованного состояния
function placeFromClick(event: MouseEvent, list: "found" | "recent"): Place | undefined {
  if (!(event.target instanceof Element) || !shown) {
    return undefined;
  }
  const clicked = event.target.closest<HTMLButtonElement>("button");
  return clicked ? shown[list][Number(clicked.dataset.index)] : undefined;
}

export function setupUi(handlers: UiHandlers): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handlers.onSearch(input.value.trim());
  });
  cityList.addEventListener("click", (event) => {
    const place = placeFromClick(event, "found");
    if (place) {
      handlers.onChoose(place);
    }
  });
  recentList.addEventListener("click", (event) => {
    const place = placeFromClick(event, "recent");
    if (place) {
      handlers.onChoose(place);
    }
  });
}
