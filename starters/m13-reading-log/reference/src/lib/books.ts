// Расчёты трекера чтения — урок 13.5. Чистые функции: без React и localStorage, поэтому с тестами
import type { Book } from "../types";
import { addDays, daysBetween, isDayKey } from "./dates";

// На какой странице сейчас: последняя запись или 0, если не начинали
export function currentPage(book: Book): number {
  return book.entries.at(-1)?.page ?? 0;
}

export function percent(book: Book): number {
  return Math.round((currentPage(book) / book.pages) * 100);
}

export function isFinished(book: Book): boolean {
  return currentPage(book) >= book.pages;
}

// Проверка номера страницы из поля ввода: текст ошибки или null, если всё хорошо
export function checkPage(book: Book, page: number): string | null {
  if (!Number.isInteger(page)) return "Введите номер страницы целым числом";
  if (page < 1 || page > book.pages) return `Страница — от 1 до ${book.pages}`;
  return null;
}

// Записать «сегодня я на странице page». За один день — одна запись: вторая заменяет первую.
// Книгу не меняет, а возвращает новую — так React увидит изменение, урок 8.4
export function logPage(book: Book, page: number, day: string): Book {
  const entries = book.entries.filter((entry) => entry.day !== day);
  entries.push({ day, page });
  entries.sort((a, b) => a.day.localeCompare(b.day));
  return { ...book, entries };
}

// Средняя скорость: страниц в день со дня, когда книгу добавили, включая сегодня
export function pagesPerDay(book: Book, today: string): number {
  const days = daysBetween(book.addedAt, today) + 1;
  return currentPage(book) / Math.max(days, 1);
}

// Когда дочитаю при нынешней скорости. null — уже прочитана или ещё не начинали
export function finishForecast(book: Book, today: string): string | null {
  const speed = pagesPerDay(book, today);
  if (isFinished(book) || speed === 0) return null;
  const daysLeft = Math.ceil((book.pages - currentPage(book)) / speed);
  return addDays(today, daysLeft);
}

// Сколько страниц прочитано сегодня по всем книгам: сегодняшняя запись минус предыдущая
export function readToday(books: Book[], today: string): number {
  let total = 0;
  for (const book of books) {
    const index = book.entries.findIndex((entry) => entry.day === today);
    if (index === -1) continue;
    const before = index > 0 ? book.entries[index - 1].page : 0;
    total += Math.max(book.entries[index].page - before, 0);
  }
  return total;
}

// Проверка данных из localStorage: массив книг правильной формы? Иначе начнём с пустого списка
export function isBooks(value: unknown): value is Book[] {
  return (
    Array.isArray(value) &&
    value.every(
      (book) =>
        typeof book?.id === "string" &&
        typeof book.title === "string" &&
        typeof book.author === "string" &&
        Number.isInteger(book.pages) &&
        isDayKey(book.addedAt) &&
        Array.isArray(book.entries),
    )
  );
}
