// Запросы к Open-Meteo. Страницу не трогает — только сеть и проверка ответов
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

async function getJSON(url: string): Promise<unknown> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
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

export async function getTemperature(place: Place): Promise<number> {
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
