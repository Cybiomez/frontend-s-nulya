// Запросы к Open-Meteo. Модуль не трогает страницу — его можно проверить в Node: node check-api.ts
import { isObject } from "./types.ts";
import type { CurrentWeather, DailyForecast, Forecast, Place } from "./types.ts";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const TIMEOUT = 8000; // миллисекунд

// Ошибка с кодом ответа: отличаем через instanceof и читаем status
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Ответ — unknown: что пришло на самом деле, проверяем сами
async function getJSON(url: string): Promise<unknown> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) {
    throw new ApiError(`Сервер погоды ответил ошибкой ${response.status}`, response.status);
  }
  return response.json();
}

// ---------- Поиск города ----------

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
  // «Татарстан, Россия»; у некоторых мест нет области
  const region = [city.admin1, city.country].filter((part) => typeof part === "string").join(", ");
  return {
    id: city.id,
    name: city.name,
    region,
    latitude: city.latitude,
    longitude: city.longitude,
  };
}

// Города по названию: массив мест, пустой — если ничего не нашлось
export async function searchCities(name: string): Promise<Place[]> {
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

// ---------- Прогноз ----------

const CURRENT_NUMBERS = [
  "temperature_2m",
  "apparent_temperature",
  "relative_humidity_2m",
  "weather_code",
  "wind_speed_10m",
];

function isCurrent(value: unknown): value is CurrentWeather {
  return (
    isObject(value) &&
    typeof value.time === "string" &&
    CURRENT_NUMBERS.every((key) => typeof value[key] === "number")
  );
}

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((item) => typeof item === "number");
}

function isDaily(value: unknown): value is DailyForecast {
  return (
    isObject(value) &&
    Array.isArray(value.time) &&
    value.time.every((item) => typeof item === "string") &&
    isNumberArray(value.weather_code) &&
    isNumberArray(value.temperature_2m_max) &&
    isNumberArray(value.temperature_2m_min) &&
    Array.isArray(value.precipitation_probability_max) &&
    value.precipitation_probability_max.every((item) => item === null || typeof item === "number")
  );
}

// Погода сейчас и прогноз на 7 дней по координатам
export async function getForecast(latitude: number, longitude: number): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    wind_speed_unit: "ms",
    timezone: "auto",
    forecast_days: "7",
  });
  const data = await getJSON(`${FORECAST_URL}?${params}`);
  if (!isObject(data) || !isCurrent(data.current) || !isDaily(data.daily)) {
    throw new Error("Сервер погоды прислал непонятный ответ");
  }
  return { current: data.current, daily: data.daily };
}
