// Даты — ключами дня "2026-12-03". Взято из трекера привычек (модуль 8), добавлено daysBetween

// Ключ дня по местному времени. toISOString() не подходит: он считает по Гринвичу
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

// addDays("2026-12-03", 30) → "2027-01-02"
export function addDays(key: string, days: number): string {
  const date = fromDayKey(key);
  date.setDate(date.getDate() + days);
  return toDayKey(date);
}

// Сколько дней от from до to: daysBetween("2026-12-01", "2026-12-03") → 2.
// Math.round — из-за перевода часов в сутках бывает 23 или 25 часов
export function daysBetween(from: string, to: string): number {
  return Math.round((fromDayKey(to).getTime() - fromDayKey(from).getTime()) / 86_400_000);
}

// "15 дек."
export function dateLabel(day: string): string {
  return fromDayKey(day).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

export function isDayKey(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}
