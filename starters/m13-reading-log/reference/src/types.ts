// Данные трекера чтения — урок 13.5. Всё хранится в localStorage, сервера нет

// Запись в дневнике: в этот день дочитал(а) до этой страницы
export type Entry = { day: string; page: number }; // day — "2026-12-03"

export type Book = {
  id: string;
  title: string;
  author: string;
  pages: number; // всего страниц
  addedAt: string; // день, когда книгу добавили, — "2026-12-03"
  entries: Entry[]; // от старых к новым, один день — одна запись
};
