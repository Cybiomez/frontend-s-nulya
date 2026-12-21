// Запросы к Open-Meteo. Модуль не трогает страницу — его можно проверить в Node: node check-api.js
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const TIMEOUT = 8000; // миллисекунд

// fetch + проверка статуса + таймаут — из урока 6.3
async function getJSON(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) {
    throw new Error(`Сервер погоды ответил ошибкой ${response.status}`);
  }
  return response.json();
}

// Из ответа геокодера берём только то, что нужно приложению
function toPlace(city) {
  return {
    id: city.id,
    name: city.name,
    // «Татарстан, Россия»; filter(Boolean) выбрасывает пустое: у некоторых мест нет области или страны
    region: [city.admin1, city.country].filter(Boolean).join(", "),
    latitude: city.latitude,
    longitude: city.longitude,
  };
}

// Города по названию: массив мест, пустой — если ничего не нашлось
export async function searchCities(name) {
  const params = new URLSearchParams({ name, count: 5, language: "ru", format: "json" });
  const data = await getJSON(`${GEO_URL}?${params}`);
  // Если ничего не нашлось, поля results в ответе нет совсем
  return (data.results || []).map(toPlace);
}

// Погода сейчас и прогноз на 7 дней по координатам
export async function getForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    wind_speed_unit: "ms",
    timezone: "auto",
    forecast_days: 7,
  });
  return getJSON(`${FORECAST_URL}?${params}`);
}
