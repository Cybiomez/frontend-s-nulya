// Страница заметки по адресу /notes/5 — уроки 11.1–11.3
import { notFound } from "next/navigation";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { formatDate, parseId } from "@/lib/format";
import { getNote } from "@/lib/notes";

// Заголовок вкладки — из самой заметки
export async function generateMetadata({ params }: PageProps<"/notes/[id]">) {
  const id = parseId((await params).id);
  const note = id ? await getNote(id) : null;
  return { title: note?.title ?? "Заметка не найдена" };
}

export default async function NotePage({ params }: PageProps<"/notes/[id]">) {
  const id = parseId((await params).id); // params — Promise: адрес известен только при запросе
  const note = id ? await getNote(id) : null;
  if (!note) notFound();

  return (
    <article>
      <h1 className="mb-2 text-2xl font-bold break-words">{note.title}</h1>
      <p className="mb-6 text-sm text-zinc-500">
        Изменена {formatDate(note.updatedAt)} · создана {formatDate(note.createdAt)}
      </p>
      <div className="mb-6 whitespace-pre-wrap break-words">{note.body || "Без текста."}</div>
      {/* Серверный компонент передаёт клиентскому данные — через пропсы, урок 11.2 */}
      <CopyLinkButton path={`/notes/${note.id}`} />
    </article>
  );
}
