// Типы данных приложения и проверки к ним. Страницу и сеть не трогает

export type Place = {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

export type StatusKind = "loading" | "error" | "empty" | "";

// Всё, что видно на экране, получается из этого объекта
export type AppState = {
  status: StatusKind;
  message: string; // текст строки состояния
  searching: boolean; // идёт поиск — кнопка «Найти» недоступна
  found: Place[]; // города из последнего поиска
  selected: Place | null; // выбранный город
  temperature: number | null; // его температура, пока не загрузили — null
  recent: Place[]; // недавние города
};

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// Проверка во время выполнения: это точно «место»?
export function isPlace(value: unknown): value is Place {
  return (
    isObject(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.region === "string" &&
    typeof value.latitude === "number" &&
    typeof value.longitude === "number"
  );
}
