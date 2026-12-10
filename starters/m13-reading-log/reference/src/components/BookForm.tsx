// Форма «Добавить книгу» — урок 13.5. Проверка своя: сервера нет, данные только у вас
import { useState, type FormEvent } from "react";
import type { Book } from "../types.ts";

type Props = { today: string; onAdd: (book: Book) => void };

export function BookForm({ today, onAdd }: Props) {
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title")).trim();
    const pages = Number(data.get("pages"));

    if (!title) return setError("Введите название");
    if (!Number.isInteger(pages) || pages < 1 || pages > 10_000) {
      return setError("Страниц — целое число от 1 до 10 000");
    }

    onAdd({
      id: crypto.randomUUID(),
      title,
      author: String(data.get("author")).trim(),
      pages,
      addedAt: today,
      entries: [],
    });
    setError("");
    form.reset();
  }

  return (
    <form className="card add-form" onSubmit={handleSubmit} noValidate>
      <h2>Новая книга</h2>
      <label>
        Название
        <input name="title" required />
      </label>
      <label>
        Автор
        <input name="author" />
      </label>
      <label>
        Страниц
        <input name="pages" type="number" min={1} max={10000} inputMode="numeric" required />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button type="submit">Добавить</button>
    </form>
  );
}
