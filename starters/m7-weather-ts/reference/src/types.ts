// Типы данных «Погоды» и проверки к ним. Страницу и сеть не трогает

// «Место» — наш формат города, урок 6.4
export type Place = {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

// Погода сейчас — поле current ответа Open-Meteo
export type CurrentWeather = {
  time: string;
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
};

// Прогноз по дням — поле daily: параллельные массивы, по элементу на день
export type DailyForecast = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: (number | null)[]; // null — данных на этот день нет
};

export type Forecast = {
  current: CurrentWeather;
  daily: DailyForecast;
};

export type StatusKind = "loading" | "error" | "empty" | "";

// Всё, что видно на экране, получается из этого объекта
export type AppState = {
  status: StatusKind;
  message: string; // текст строки состояния
  searching: boolean; // идёт поиск — кнопка «Найти» недоступна
  found: Place[]; // города из последнего поиска
  current: Place | null; // город, погода которого на экране
  forecast: Forecast | null; // его погода
  favorites: Place[];
};

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isPlace(value: unknown): value is Place {
  return (
    isObject(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.region === "string" &&
    typeof value.latitude === "number" &&
    typeof value.longitude === "number"
  );
}
