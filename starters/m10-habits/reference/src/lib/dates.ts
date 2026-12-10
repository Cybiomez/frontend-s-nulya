// Даты для трекера. Готовый модуль стартового набора: работа с датами — не тема модулей 8 и 9.
// День хранится строкой "2026-12-03" — ключом дня. Такую строку легко сравнить, сохранить в JSON и проверить.
// Модуль не знает про React и страницу: в модуле 10 его проверят тесты

// Ключ дня по местному времени. toISOString() не подходит: он считает по Гринвичу,
// и в первые часы после полуночи по Москве вернул бы вчерашний день
export function toDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayKey(): string {
  return toDayKey(new Date());
}

// "2026-12-03" → дата в полночь по местному времени
function fromDayKey(key: string): Date {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Сдвинуть день: addDays("2026-12-03", -1) → "2026-12-02". Сам переходит через месяц и год
export function addDays(key: string, days: number): string {
  const date = fromDayKey(key);
  date.setDate(date.getDate() + days);
  return toDayKey(date);
}

// Семь дней недели, в которую входит day, — с понедельника по воскресенье
export function weekDays(day: string): string[] {
  const weekday = (fromDayKey(day).getDay() + 6) % 7; // понедельник — 0, воскресенье — 6
  const monday = addDays(day, -weekday);
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

// Последние count дней по day включительно, от старых к новым: lastDays("2026-12-03", 3) →
// ["2026-12-01", "2026-12-02", "2026-12-03"]. Модуль 9: календарь привычки и статистика
export function lastDays(day: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => addDays(day, index - count + 1));
}

// Подписи для заголовков: "пн" и "1 дек."
export function weekdayLabel(day: string): string {
  return fromDayKey(day).toLocaleDateString("ru-RU", { weekday: "short" });
}

export function dateLabel(day: string): string {
  return fromDayKey(day).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

// "1 день", "3 дня", "5 дней" — Intl.PluralRules знает правила русского языка
const plural = new Intl.PluralRules("ru-RU");
const DAY_WORDS: Partial<Record<Intl.LDMLPluralRule, string>> = { one: "день", few: "дня" };

export function daysWord(count: number): string {
  return `${count} ${DAY_WORDS[plural.select(count)] ?? "дней"}`;
}

// Проверка для данных из localStorage: это строка вида "2026-12-03"?
export function isDayKey(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}
