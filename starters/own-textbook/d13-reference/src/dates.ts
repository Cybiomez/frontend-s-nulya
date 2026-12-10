// Дни — строками "2026-12-03" по местному времени — урок 13.Д. Взято из трекера привычек (модуль 8)

// toISOString() не подходит: он считает по Гринвичу, и после полуночи по Москве вернул бы вчера
export function toDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayKey(): string {
  return toDayKey(new Date());
}

function fromDayKey(key: string): Date {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// addDays("2026-12-01", -1) → "2026-11-30": сам переходит через месяц и год
export function addDays(key: string, days: number): string {
  const date = fromDayKey(key);
  date.setDate(date.getDate() + days);
  return toDayKey(date);
}

// Последние count дней по day включительно, от старых к новым
export function lastDays(day: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => addDays(day, index - count + 1));
}

// "3 дек."
export function dateLabel(day: string): string {
  return fromDayKey(day).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

export function isDayKey(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}
