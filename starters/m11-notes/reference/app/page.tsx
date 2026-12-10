// Главная: список заметок — уроки 11.1, 11.3 и 11.5
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { NoteList } from "@/components/NoteList";
import { listNotes } from "@/lib/notes";

// Серверный компонент: читает базу прямо здесь, без API и useEffect — урок 11.3
async function Notes() {
  await connection(); // данные — на каждый запрос, не в момент сборки
  const notes = await listNotes();
  return <NoteList notes={notes} />;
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
      {/* Пока база отвечает, видна подпись; заголовок и кнопка уже на экране */}
      <Suspense fallback={<p className="text-zinc-500">Загружаем заметки…</p>}>
        <Notes />
      </Suspense>
    </>
  );
}
