// Типы песочницы «Мои города»

// Город из моего списка: куда хочется поехать или где уже удалось побывать
export type City = {
  id: string;
  name: string;
  note: string;
  visited: boolean;
};

// Из ts-start (урок 7.5): место из геокодера Open-Meteo и проверка «это объект». Нужны api.ts — урок 8.6
export type Place = {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
