// Точка входа: связать действия человека, данные и отрисовку
import { ApiError, searchCities, getForecast } from "./api.ts";
import { loadFavorites, saveFavorites, toggleFavorite, loadLast, saveLast } from "./storage.ts";
import { getState, setState, onStateChange } from "./state.ts";
import { render, setupUi } from "./ui.ts";
import type { Place } from "./types.ts";

let lastRequest = 0; // номер последнего запроса погоды — чтобы старый ответ не перебил новый

// Понятный текст ошибки — как в уроке 6.3. В catch ошибка — unknown, поэтому сначала instanceof
function errorText(error: unknown): string {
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

async function search(name: string): Promise<void> {
  setState({ status: "loading", message: "Ищем город…", searching: true, found: [] });
  try {
    const found = await searchCities(name);
    if (found.length === 0) {
      setState({
        status: "empty",
        message: `Город «${name}» не найден. Проверьте, нет ли опечатки.`,
      });
      return;
    }
    setState({ status: "", message: "Выберите город:", found });
  } catch (error) {
    console.error(error);
    setState({ status: "error", message: errorText(error) });
  } finally {
    setState({ searching: false });
  }
}

async function showForecast(place: Place): Promise<void> {
  const request = ++lastRequest;
  setState({
    status: "loading",
    message: `Загружаем погоду: ${place.name}…`,
    found: [],
    current: null,
    forecast: null,
  });
  try {
    const forecast = await getForecast(place.latitude, place.longitude);
    if (request !== lastRequest) {
      return; // пока ждали, выбрали другой город — этот ответ уже не нужен
    }
    saveLast(place);
    setState({ status: "", message: "", current: place, forecast });
  } catch (error) {
    if (request !== lastRequest) {
      return;
    }
    console.error(error);
    setState({ status: "error", message: errorText(error) });
  }
}

// Изменить → сохранить → нарисовать: рисует setState
function updateFavorites(favorites: Place[]): void {
  saveFavorites(favorites);
  setState({ favorites });
}

onStateChange(render);
setupUi({
  onSearch: search,
  onChoose: showForecast,
  onToggleFavorite: () => {
    const { current, favorites } = getState();
    if (current) {
      updateFavorites(toggleFavorite(favorites, current));
    }
  },
  onRemoveFavorite: (place) => updateFavorites(toggleFavorite(getState().favorites, place)),
});

// Первый запуск: избранное и последний открытый город
setState({ favorites: loadFavorites() });
const last = loadLast();
if (last) {
  showForecast(last);
}
