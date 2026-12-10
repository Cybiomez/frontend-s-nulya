// Теги заметки — урок 13.4: сначала тесты в tags.test.ts, потом этот код.
// Чистые функции: без базы и React

export const TAGS_MAX = 5;
export const TAG_LENGTH_MAX = 30;

// Тег — буквы, цифры, дефис и подчёркивание. \p{L} — любая буква, и русская тоже
export const TAG_PATTERN = /^[\p{L}\p{N}_-]+$/u;

// Строка из поля формы → массив тегов: «Работа, #дом дом» → ["работа", "дом"].
// Разделители — запятые и пробелы, # в начале не нужен, регистр не важен, повторы убираются.
// Лишнего не обрезает: слишком длинные теги и лишние штуки отсеет проверка zod с понятной ошибкой
export function parseTags(text: string): string[] {
  const tags = text
    .split(/[\s,]+/)
    .map((tag) => tag.replace(/^#+/, "").toLocaleLowerCase("ru-RU"))
    .filter((tag) => tag !== "");
  return [...new Set(tags)]; // Set хранит только уникальные значения и помнит порядок — урок 12.5
}

// Массив тегов → строка для поля формы: ["работа", "дом"] → «работа, дом»
export function formatTags(tags: string[]): string {
  return tags.join(", ");
}
