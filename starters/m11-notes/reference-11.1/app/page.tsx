// Главная: список заметок — урок 11.1. Адрес / — потому что файл лежит прямо в app
import Link from "next/link";
import { excerpt, formatDate } from "@/lib/format";
import { sampleNotes } from "@/lib/sample-notes";

export default function HomePage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Мои заметки</h1>
      <ul className="flex flex-col gap-3">
        {sampleNotes.map((note) => (
          <li key={note.id} className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
            <Link
              href={`/notes/${note.id}`}
              className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
            >
              {note.title}
            </Link>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">{excerpt(note.body)}</p>
            <p className="mt-1 text-sm text-zinc-500">{formatDate(note.updatedAt)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
