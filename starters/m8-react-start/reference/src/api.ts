// Запросы к Open-Meteo — из песочницы ts-start (урок 7.5).
// Урок 8.6: у каждой функции появился signal — чтобы React мог отменить запрос, — и getWeather
import { isObject } from "./types.ts";
import type { Place } from "./types.ts";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const TIMEOUT = 8000; // миллисекунд

// Ошибка с кодом ответа сервера. Класс нужен, чтобы отличать её через instanceof и читать status
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function getJSON(url: string, signal: AbortSignal): Promise<unknown> {
  // Запрос прервётся по любой из двух причин: отменили (signal) или вышло время
  const response = await fetch(url, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT)]),
  });
  if (!response.ok) {
    throw new ApiError(`Сервер погоды ответил ошибкой ${response.status}`, response.status);
  }
  return response.json();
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

export async function searchCities(name: string, signal: AbortSignal): Promise<Place[]> {
  const params = new URLSearchParams({ name, count: "5", language: "ru", format: "json" });
  const data = await getJSON(`${GEO_URL}?${params}`, signal);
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

export async function getTemperature(place: Place, signal: AbortSignal): Promise<number> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: "temperature_2m",
  });
  const data = await getJSON(`${FORECAST_URL}?${params}`, signal);
  if (
    !isObject(data) ||
    !isObject(data.current) ||
    typeof data.current.temperature_2m !== "number"
  ) {
    throw new Error("Сервер погоды прислал непонятный ответ");
  }
  return data.current.temperature_2m;
}

export type Weather = {
  place: Place;
  temperature: number;
};

// Погода по названию города: найти место, взять первое, узнать температуру
export async function getWeather(name: string, signal: AbortSignal): Promise<Weather> {
  const places = await searchCities(name, signal);
  if (places.length === 0) {
    throw new Error(`Город «${name}» не нашёлся в геокодере`);
  }
  const temperature = await getTemperature(places[0], signal);
  return { place: places[0], temperature };
}
