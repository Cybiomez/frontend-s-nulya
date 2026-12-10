// Карточка книги: прогресс, прогноз и «я на странице…» — урок 13.5
import { useId, useState, type FormEvent } from "react";
import { checkPage, currentPage, finishForecast, isFinished, percent } from "../lib/books.ts";
import { dateLabel } from "../lib/dates.ts";
import type { Book } from "../types.ts";

type Props = {
  book: Book;
  today: string;
  onSave: (id: string, page: number) => void;
  onRemove: (id: string) => void;
};

export function BookCard({ book, today, onSave, onRemove }: Props) {
  const [error, setError] = useState("");
  const id = useId();
  const forecast = finishForecast(book, today);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const page = Number(new FormData(event.currentTarget).get("page"));
    const problem = checkPage(book, page);
    if (problem) return setError(problem);
    setError("");
    onSave(book.id, page);
  }

  return (
    <li className="card book">
      <h2>{book.title}</h2>
      {book.author && <p className="muted">{book.author}</p>}

      <progress max={book.pages} value={currentPage(book)} aria-labelledby={`${id}-progress`} />
      <p id={`${id}-progress`}>
        Страница {currentPage(book)} из {book.pages} · {percent(book)}%
      </p>

      {isFinished(book) ? (
        <p className="done">Прочитана ✓</p>
      ) : (
        <>
          {forecast && <p className="muted">При нынешней скорости — до {dateLabel(forecast)}</p>}
          <form className="page-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor={`${id}-page`}>Я на странице</label>
            <input
              id={`${id}-page`}
              name="page"
              type="number"
              min={1}
              max={book.pages}
              defaultValue={currentPage(book) || ""}
              key={currentPage(book)} // после записи — новое значение в поле
              inputMode="numeric"
            />
            <button type="submit">Записать</button>
          </form>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </>
      )}

      <button
        type="button"
        className="link"
        onClick={() => {
          if (confirm(`Удалить «${book.title}»?`)) onRemove(book.id);
        }}
      >
        Удалить
      </button>
    </li>
  );
}
