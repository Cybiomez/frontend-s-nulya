// Список заметок с мгновенным удалением — урок 11.5, теги — урок 13.6.
// Клиентский: useOptimistic и обработчик нажатия работают только в браузере
"use client";

import Link from "next/link";
import { startTransition, useOptimistic } from "react";
import { deleteNoteAction } from "@/app/actions";
import { excerpt, formatDate } from "@/lib/format";
import type { Note } from "@/lib/types";
import { TagList } from "./TagList";

type Props = { notes: Note[]; emptyText: string };

export function NoteList({ notes, emptyText }: Props) {
  // Оптимистичный список: заметка пропадает сразу, не дожидаясь ответа сервера.
  // Сервер ответил — React берёт настоящий список из пропса notes
  const [visible, removeOptimistic] = useOptimistic(notes, (current, id: number) =>
    current.filter((note) => note.id !== id),
  );

  function handleDelete(id: number) {
    startTransition(async () => {
      removeOptimistic(id);
      await deleteNoteAction(id);
    });
  }

  if (visible.length === 0) {
    return <p className="text-zinc-500">{emptyText}</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {visible.map((note) => (
        <li
          key={note.id}
          className="flex items-start justify-between gap-4 rounded border border-zinc-200 p-4 dark:border-zinc-800"
        >
          <div className="min-w-0">
            <Link
              href={`/notes/${note.id}`}
              className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
            >
              {note.title}
            </Link>
            {note.body && (
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">{excerpt(note.body)}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <TagList tags={note.tags} />
              <span className="text-sm text-zinc-500">{formatDate(note.updatedAt)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleDelete(note.id)}
            aria-label={`Удалить «${note.title}»`}
            className="shrink-0 rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
          >
            Удалить
          </button>
        </li>
      ))}
    </ul>
  );
}
