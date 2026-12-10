// Трекер чтения — урок 13.5: свой сервис для себя, сделанный вместе с ИИ
import { BookCard } from "./components/BookCard.tsx";
import { BookForm } from "./components/BookForm.tsx";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";
import { isBooks, isFinished, logPage, readToday } from "./lib/books.ts";
import { todayKey } from "./lib/dates.ts";
import { pagesWord } from "./lib/words.ts";
import type { Book } from "./types.ts";

export function App() {
  const [books, setBooks] = useLocalStorage<Book[]>("reading:books", [], isBooks);
  const today = todayKey();
  // Сначала те, что читаю, потом прочитанные
  const sorted = [...books].sort((a, b) => Number(isFinished(a)) - Number(isFinished(b)));

  function addBook(book: Book) {
    setBooks([...books, book]);
  }

  function savePage(id: string, page: number) {
    setBooks(books.map((book) => (book.id === id ? logPage(book, page, today) : book)));
  }

  function removeBook(id: string) {
    setBooks(books.filter((book) => book.id !== id));
  }

  return (
    <main className="page">
      <header className="header">
        <h1>Что я читаю</h1>
        <p className="muted">Сегодня прочитано: {pagesWord(readToday(books, today))}</p>
      </header>

      <BookForm today={today} onAdd={addBook} />

      {sorted.length === 0 ? (
        <p className="muted">Книг пока нет. Добавьте ту, что читаете сейчас.</p>
      ) : (
        <ul className="books">
          {sorted.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              today={today}
              onSave={savePage}
              onRemove={removeBook}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
