// Урок 6.2: запросы к Open-Meteo из кода. Работает и в браузере, и в терминале: node reference\script.js
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";

// Температура сейчас по координатам
async function getTemperature(latitude, longitude) {
  const params = new URLSearchParams({ latitude, longitude, current: "temperature_2m", timezone: "auto" });
  const response = await fetch(`${FORECAST_URL}?${params}`);
  const data = await response.json();
  return data.current.temperature_2m;
}

// Первый найденный город или undefined
async function findCity(name) {
  const params = new URLSearchParams({ name, count: 1, language: "ru" });
  const response = await fetch(`${GEO_URL}?${params}`);
  const data = await response.json();
  // Если ничего не нашлось, поля results в ответе нет совсем
  return data.results ? data.results[0] : undefined;
}

// Задание: «Казань, Россия: -4 °C» — сначала город, потом погода по его координатам
async function showWeather(name) {
  const city = await findCity(name);
  if (!city) {
    console.log(`Город «${name}» не найден`);
    return;
  }
  const temperature = await getTemperature(city.latitude, city.longitude);
  console.log(`${city.name}, ${city.country}: ${Math.round(temperature)} °C`);
}

async function main() {
  await showWeather("Казань");
  await showWeather("Йцукен");

  // По очереди: каждый запрос ждёт предыдущий
  console.time("по очереди");
  for (const name of ["Москва", "Новосибирск", "Владивосток"]) {
    await showWeather(name);
  }
  console.timeEnd("по очереди");

  // Одновременно: Promise.all ждёт, пока выполнятся все
  console.time("одновременно");
  await Promise.all(["Москва", "Новосибирск", "Владивосток"].map((name) => showWeather(name)));
  console.timeEnd("одновременно");

  // Один запрос падает (широты 999 нет): Promise.all отклонился бы целиком, allSettled даёт отчёт по каждому
  const temperatures = await Promise.allSettled([
    getTemperature(55.75, 37.62), // Москва
    getTemperature(999, 37.62), // такой широты нет
    getTemperature(43.12, 131.9), // Владивосток
  ]);
  for (const result of temperatures) {
    if (result.status === "fulfilled") {
      console.log(`${result.value} °C`);
    } else {
      console.log(`Не получилось: ${result.reason.message}`);
    }
  }
}

main();
