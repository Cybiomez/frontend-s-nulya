// Поиск и фильтр заметок — уроки 13.2, 13.4 и 13.6. Чистые функции: без базы и React.
// Ищем в JavaScript, а не в SQL: LIKE в SQLite не знает, что «Х» и «х» — одна буква, урок 13.4.
// Перебор всех заметок — O(n), урок 12.4: для сотен и тысяч заметок это миллисекунды
import type { Note } from "./types";

// Текст для сравнения: нижний регистр по-русски, ё = е, пробелы схлопнуты
export function normalize(text: string): string {
  return text.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").replace(/\s+/g, " ").trim();
}

// Заметка подходит, если каждое слово запроса есть в заголовке, тексте или тегах.
// Пустой запрос подходит всем
export function matchesQuery(note: Note, query: string): boolean {
  const words = normalize(query).split(" ").filter(Boolean);
  const haystack = normalize([note.title, note.body, ...note.tags].join(" "));
  return words.every((word) => haystack.includes(word));
}

export type NoteFilter = { q: string; tag: string };

export function filterNotes(notes: Note[], { q, tag }: NoteFilter): Note[] {
  return notes.filter((note) => (tag === "" || note.tags.includes(tag)) && matchesQuery(note, q));
}

// Значение из адреса: ?q=хлеб → "хлеб". Параметр может прийти массивом (?q=a&q=b) или не прийти вовсе
export function firstParam(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

// Все теги со счётчиками для облака тегов: частые первыми, при равенстве — по алфавиту
export function countTags(notes: Note[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const note of notes) {
    for (const tag of note.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ru"));
}

// Адрес с фильтром: только непустые параметры. { q: "хлеб", tag: "" } → "/?q=хлеб" (в адресе — закодировано)
export function searchHref(filter: Partial<NoteFilter>, pathname = "/"): string {
  const params = new URLSearchParams();
  if (filter.q) params.set("q", filter.q);
  if (filter.tag) params.set("tag", filter.tag);
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
