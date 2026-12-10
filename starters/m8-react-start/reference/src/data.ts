// Начальный список городов. У новых городов id сделает crypto.randomUUID() — урок 8.5
import type { City } from "./types.ts";

export const initialCities: City[] = [
  { id: "kazan", name: "Казань", note: "Кремль, Кул-Шариф и чак-чак", visited: true },
  { id: "pskov", name: "Псков", note: "Кром и Мирожский монастырь", visited: false },
  { id: "kaliningrad", name: "Калининград", note: "Куршская коса и Балтика", visited: false },
  { id: "almaty", name: "Алматы", note: "Медеу и Большое Алматинское озеро", visited: true },
  { id: "tbilisi", name: "Тбилиси", note: "", visited: false },
];
