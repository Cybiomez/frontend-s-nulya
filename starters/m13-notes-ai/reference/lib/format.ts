// Мелкие функции для показа заметок — урок 11.1. Чистые: без базы и React, их легко тестировать

// Дата по-русски: «3 дек. 2026 г., 17:14». Часовой пояс — явно, иначе сервер Vercel покажет время по Гринвичу
export function formatDate(iso: string, timeZone = "Europe/Moscow"): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso));
}

// Начало текста для списка: не длиннее max символов, обрезано по слову, с многоточием
export function excerpt(text: string, max = 120): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max / 2 ? cut.slice(0, lastSpace) : cut) + "…";
}

// id из адреса /notes/[id]: только целое положительное число, иначе null
export function parseId(value: string): number | null {
  return /^\d+$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

// Слово в нужной форме для числа: 1 слово, 2 слова, 5 слов — урок 13.1.
// Intl.PluralRules знает правила русского языка, включая 11–14 и 21
const pluralRules = new Intl.PluralRules("ru-RU");

export function plural(count: number, forms: [one: string, few: string, many: string]): string {
  const rule = pluralRules.select(count);
  const form = rule === "one" ? forms[0] : rule === "few" ? forms[1] : forms[2];
  return `${count} ${form}`;
}

// Сколько слов в тексте и сколько минут его читать: 180 слов в минуту, не меньше минуты — урок 13.1
export function readingTime(text: string): { words: number; minutes: number } {
  const words = text.split(/\s+/).filter(Boolean).length;
  return { words, minutes: Math.max(1, Math.ceil(words / 180)) };
}
