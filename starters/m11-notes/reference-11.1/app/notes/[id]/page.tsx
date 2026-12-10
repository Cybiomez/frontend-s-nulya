// Страница заметки: /notes/1, /notes/2… — урок 11.1. [id] в имени папки — часть адреса, которая меняется
import { notFound } from "next/navigation";
import { formatDate, parseId } from "@/lib/format";
import { findSampleNote } from "@/lib/sample-notes";

// Заголовок вкладки — из самой заметки
export async function generateMetadata({ params }: PageProps<"/notes/[id]">) {
  const id = parseId((await params).id);
  const note = id ? findSampleNote(id) : null;
  return { title: note?.title ?? "Заметка не найдена" };
}

export default async function NotePage({ params }: PageProps<"/notes/[id]">) {
  const id = parseId((await params).id); // params — Promise: адрес известен только при запросе
  const note = id ? findSampleNote(id) : null;
  if (!note) notFound(); // покажет app/not-found.tsx

  return (
    <article>
      <h1 className="mb-2 text-2xl font-bold break-words">{note.title}</h1>
      <p className="mb-6 text-sm text-zinc-500">
        Изменена {formatDate(note.updatedAt)} · создана {formatDate(note.createdAt)}
      </p>
      <div className="whitespace-pre-wrap break-words">{note.body}</div>
    </article>
  );
}
