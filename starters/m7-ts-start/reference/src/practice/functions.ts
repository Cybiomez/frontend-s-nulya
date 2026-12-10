// Урок 7.3 — функции и дженерики. Запуск: node src/practice/functions.ts

type Place = {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

type StatusKind = "loading" | "error" | "empty" | "";

// ---------- Шаги 1–2. Параметры и результат ----------
function formatTemp(value: number): string {
  return `${Math.round(value)}°`;
}

// Необязательный параметр и параметр со значением по умолчанию
function statusLine(text: string, kind: StatusKind = "", details?: string): string {
  const line = kind ? `[${kind}] ${text}` : text;
  return details ? `${line} (${details})` : line;
}

console.log(formatTemp(-4.5));
console.log(statusLine("Ищем город…", "loading"));
console.log(statusLine("Нет связи", "error", "TypeError"));

// ---------- Шаг 3. Функции как значения ----------
const places: Place[] = [
  {
    id: 551487,
    name: "Казань",
    region: "Татарстан, Россия",
    latitude: 55.78874,
    longitude: 49.12214,
  },
  {
    id: 1527534,
    name: "Ош",
    region: "Ошская Область, Кыргызстан",
    latitude: 40.52828,
    longitude: 72.7985,
  },
];

// Тип функции: принимает место, ничего не возвращает
type PlaceHandler = (place: Place) => void;

function forEachPlace(list: Place[], handler: PlaceHandler): void {
  for (const place of list) {
    handler(place);
  }
}

forEachPlace(places, (place) => console.log(place.name)); // тип place TypeScript знает сам

// ---------- Шаг 4. Дженерики ----------
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const firstPlace = first(places); // Place | undefined
const firstName = first(["Казань", "Ош"]); // string | undefined
const firstNumber = first<number>([]); // number | undefined
console.log(firstPlace?.region, firstName?.toUpperCase(), firstNumber);

const temperatures: Array<number> = [-4, -6, -3]; // то же, что number[]
console.log(temperatures.map(formatTemp).join(" "));

// ---------- Шаг 5. unknown вместо any ----------
const json = '{"name":"Казань","latitude":55.78874}';

const parsed: unknown = JSON.parse(json);
if (
  typeof parsed === "object" &&
  parsed !== null &&
  "name" in parsed &&
  typeof parsed.name === "string"
) {
  console.log(parsed.name.toUpperCase()); // здесь parsed.name — точно string
}

// ---------- Шаг 7. Задание: last ----------
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

console.log(last(places)?.name, last([1, 2, 3]), last<string>([]));
