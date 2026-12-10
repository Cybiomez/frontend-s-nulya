// Страница заметки по адресу /notes/5 — уроки 11.1 и 11.5; время чтения — 13.1; теги и экспорт — 13.6
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteNoteAndGoHomeAction } from "@/app/actions";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { TagList } from "@/components/TagList";
import { formatDate, parseId, plural, readingTime } from "@/lib/format";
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
  const { words, minutes } = readingTime(note.body);

  return (
    <article>
      <h1 className="mb-2 text-2xl font-bold break-words">{note.title}</h1>
      <p className="mb-2 text-sm text-zinc-500">
        Изменена {formatDate(note.updatedAt)} · создана {formatDate(note.createdAt)} ·{" "}
        {plural(words, ["слово", "слова", "слов"])} · {minutes} мин чтения
      </p>
      <div className="mb-6">
        <TagList tags={note.tags} />
      </div>
      <div className="mb-8 whitespace-pre-wrap break-words">{note.body || "Без текста."}</div>
      <div className="flex flex-wrap gap-4">
        <Link
          href={`/notes/${note.id}/edit`}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Редактировать
        </Link>
        {/* Серверный компонент передаёт клиентскому данные — через пропсы, урок 11.2 */}
        <CopyLinkButton path={`/notes/${note.id}`} />
        {/* Файл, а не страница — обычная ссылка с download, урок 13.6 */}
        <a
          href={`/notes/${note.id}/export`}
          download
          className="rounded px-4 py-2 text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950"
        >
          Скачать .md
        </a>
        {/* Форма без единой строчки JavaScript в браузере: действие выполнит сервер */}
        <form action={deleteNoteAndGoHomeAction.bind(null, note.id)}>
          <button
            type="submit"
            className="rounded px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
          >
            Удалить
          </button>
        </form>
      </div>
    </article>
  );
}
