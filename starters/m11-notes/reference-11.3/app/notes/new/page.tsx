// Новая заметка: /notes/new — урок 11.3. Серверный компонент: форма работает и без JavaScript
import type { Metadata } from "next";
import { createNoteAction } from "@/app/actions";

export const metadata: Metadata = { title: "Новая заметка" };

export default function NewNotePage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Новая заметка</h1>
      {/* action — Server Action: браузер отправит форму, функция выполнится на сервере */}
      <form action={createNoteAction} className="flex flex-col gap-4">
        <label htmlFor="title" className="font-medium">
          Заголовок
        </label>
        <input
          id="title"
          name="title"
          required
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <label htmlFor="body" className="font-medium">
          Текст
        </label>
        <textarea
          id="body"
          name="body"
          rows={8}
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="self-start rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Создать
        </button>
      </form>
    </>
  );
}
