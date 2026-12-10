// Точка входа: состояние приложения и обработчики событий
import { searchCities, getForecast } from "./api.js";
import { loadFavorites, saveFavorites, isFavorite, toggleFavorite, loadLast, saveLast } from "./storage.js";
import {
  showStatus,
  renderCities,
  clearWeather,
  renderWeather,
  updateFavButton,
  renderFavorites,
} from "./render.js";

const form = document.querySelector(".search");
const input = document.querySelector(".search__input");
const button = form.querySelector("button");
const cityList = document.querySelector(".cities");
const weather = document.querySelector(".weather");
const favoritesList = document.querySelector(".favorites__list");

let found = []; // города из последнего поиска
let current = null; // город, погода которого на экране
let favorites = loadFavorites();
let lastRequest = 0; // номер последнего запроса погоды — чтобы старый ответ не перебил новый

// Понятный текст ошибки — как в уроке 6.3
function errorText(error) {
  if (error.name === "TimeoutError") {
    return "Сервер погоды долго не отвечает. Попробуйте ещё раз.";
  }
  if (error.name === "TypeError") {
    return "Нет связи с сервером погоды. Проверьте интернет.";
  }
  return error.message;
}

async function search(name) {
  button.disabled = true;
  renderCities([]);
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

async function showForecast(place) {
  const request = ++lastRequest;
  renderCities([]);
  clearWeather();
  showStatus(`Загружаем погоду: ${place.name}…`, "loading");
  try {
    const data = await getForecast(place.latitude, place.longitude);
    if (request !== lastRequest) {
      return; // пока ждали, выбрали другой город — этот ответ уже не нужен
    }
    current = place;
    saveLast(place);
    showStatus("");
    renderWeather(place, data, isFavorite(favorites, place.id));
  } catch (error) {
    console.error(error);
    showStatus(errorText(error), "error");
  }
}

function updateFavorites(newFavorites) {
  favorites = newFavorites;
  saveFavorites(favorites);
  renderFavorites(favorites);
  if (current) {
    updateFavButton(isFavorite(favorites, current.id));
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  search(input.value.trim());
});

// Щелчок по найденному городу — делегирование, урок 5.7
cityList.addEventListener("click", (event) => {
  const cityButton = event.target.closest(".city");
  if (cityButton) {
    showForecast(found[Number(cityButton.dataset.index)]);
  }
});

weather.addEventListener("click", (event) => {
  if (event.target.closest(".fav-toggle") && current) {
    updateFavorites(toggleFavorite(favorites, current));
  }
});

favoritesList.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) {
    return;
  }
  const place = favorites.find((item) => String(item.id) === target.dataset.id);
  if (target.classList.contains("chip__remove")) {
    updateFavorites(toggleFavorite(favorites, place));
  } else {
    showForecast(place);
  }
});

// Первый запуск: избранное и последний открытый город
renderFavorites(favorites);
const last = loadLast();
if (last) {
  showForecast(last);
} else {
  showStatus("Найдите город — и здесь появится погода.");
}
