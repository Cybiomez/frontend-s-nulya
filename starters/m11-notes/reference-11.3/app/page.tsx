// Главная: список заметок из базы — уроки 11.1 и 11.3
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { excerpt, formatDate } from "@/lib/format";
import { listNotes } from "@/lib/notes";

// Серверный компонент читает базу прямо здесь — без API, fetch и useEffect
async function Notes() {
  await connection(); // данные — на каждый запрос, а не один раз при сборке
  const notes = await listNotes();

  if (notes.length === 0) {
    return <p className="text-zinc-500">Заметок пока нет. Создайте первую.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {notes.map((note) => (
        <li key={note.id} className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
          <Link
            href={`/notes/${note.id}`}
            className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            {note.title}
          </Link>
          {note.body && (
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">{excerpt(note.body)}</p>
          )}
          <p className="mt-1 text-sm text-zinc-500">{formatDate(note.updatedAt)}</p>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Мои заметки</h1>
        <Link
          href="/notes/new"
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Новая заметка
        </Link>
      </div>
      {/* Пока база отвечает — подпись; заголовок и кнопка уже на экране */}
      <Suspense fallback={<p className="text-zinc-500">Загружаем заметки…</p>}>
        <Notes />
      </Suspense>
    </>
  );
}
