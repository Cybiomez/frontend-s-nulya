// Проверка api.js без браузера: node check-api.js
import { searchCities, getForecast } from "./src/api.js";

const cities = await searchCities("Казань");
console.log(cities.length > 0 && cities[0].name === "Казань");

const nothing = await searchCities("Йцукенгшщ");
console.log(Array.isArray(nothing) && nothing.length === 0);

const forecast = await getForecast(cities[0].latitude, cities[0].longitude);
console.log(typeof forecast.current.temperature_2m === "number");
console.log(forecast.daily.time.length === 7);
