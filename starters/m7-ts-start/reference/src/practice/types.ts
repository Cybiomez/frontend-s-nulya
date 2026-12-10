// Урок 7.2 — типы. Запуск: node src/practice/types.ts. Проверка: npx tsc --noEmit

// ---------- Шаг 1. Примитивы ----------
let city = "Казань"; // тип string TypeScript вывел сам
const temperature: number = -4; // тип можно написать и явно
let isFavorite = false;
console.log(city, temperature, isFavorite);
city = "Ош";
isFavorite = true;
console.log(city, temperature, isFavorite);

// ---------- Шаг 2. Объект ----------
type Place = {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

const kazan: Place = {
  id: 551487,
  name: "Казань",
  region: "Татарстан, Россия",
  latitude: 55.78874,
  longitude: 49.12214,
};
console.log(kazan.name, kazan.region);

// ---------- Шаг 3. Массивы ----------
const favorites: Place[] = [kazan];
const names = favorites.map((place) => place.name); // string[]
console.log(names.join(", "));

// ---------- Шаг 4. Объединения и литеральные типы ----------
type StatusKind = "loading" | "error" | "empty" | "";

let kind: StatusKind = "loading";
console.log(kind);
kind = "error";
const cityId: number | string = 551487; // число или строка
console.log(kind, cityId);

// ---------- Шаг 5. interface ----------
interface Todo {
  id: string;
  text: string;
  done: boolean;
}

interface DatedTodo extends Todo {
  date: string;
}

const todo: DatedTodo = { id: "1", text: "Пройти урок 7.2", done: false, date: "2026-12-03" };
console.log(todo.text, todo.date);

// ---------- Шаг 6. Необязательные поля ----------
type GeoCity = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string; // у некоторых мест страны нет
  admin1?: string; // и области тоже
};

const singapore: GeoCity = {
  id: 1880251,
  name: "Сингапур",
  latitude: 1.36667,
  longitude: 103.8,
  country: "Сингапур",
};
console.log(singapore.admin1 ?? "области нет");

// ---------- Шаг 7. null, undefined и сужение ----------
const osh = favorites.find((place) => place.name === "Ош"); // Place | undefined
if (osh) {
  console.log(osh.region); // здесь osh — точно Place
} else {
  console.log("Оша в избранном нет");
}
console.log(osh?.region ?? "не в избранном");

function formatTemp(value: number | null): string {
  if (value === null) {
    return "—"; // данных нет
  }
  return `${Math.round(value)}°`; // здесь value — точно number
}
console.log(formatTemp(-4.5), formatTemp(null));

// ---------- Задание: погода сейчас ----------
type WindUnit = "ms" | "kmh" | "mph" | "kn";

type CurrentWeather = {
  time: string;
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
};

const now: CurrentWeather = {
  time: "2026-12-03T17:15",
  temperature_2m: -4.5,
  apparent_temperature: -8.6,
  relative_humidity_2m: 81,
  weather_code: 2,
  wind_speed_10m: 2.08,
};
const unit: WindUnit = "ms";
console.log(`${formatTemp(now.temperature_2m)}, ветер ${now.wind_speed_10m} ${unit}`);
