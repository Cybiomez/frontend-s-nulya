// Точка входа: связать действия человека, данные и отрисовку
import "./style.css";
import { searchCities, getTemperature } from "./api.ts";
import { loadRecent, saveRecent, addRecent } from "./storage.ts";
import { getState, setState, onStateChange } from "./state.ts";
import { render, setupUi, errorText } from "./ui.ts";
import type { Place } from "./types.ts";

async function search(name: string): Promise<void> {
  setState({
    status: "loading",
    message: "Ищем город…",
    searching: true,
    found: [],
    selected: null,
  });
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

async function choose(place: Place): Promise<void> {
  const recent = addRecent(getState().recent, place);
  saveRecent(recent);
  setState({
    status: "loading",
    message: `Загружаем погоду: ${place.name}…`,
    found: [],
    selected: place,
    temperature: null,
    recent,
  });
  try {
    const temperature = await getTemperature(place);
    if (getState().selected !== place) {
      return; // пока ждали, выбрали другой город — этот ответ уже не нужен
    }
    setState({ status: "", message: "", temperature });
  } catch (error) {
    if (getState().selected !== place) {
      return;
    }
    console.error(error);
    setState({ status: "error", message: errorText(error) });
  }
}

onStateChange(render);
setupUi({ onSearch: search, onChoose: choose });
setState({ recent: loadRecent() });
