// Статичная страница «О проекте» — урок 11.1. Адрес /about — по имени папки
import type { Metadata } from "next";

export const metadata: Metadata = { title: "О проекте" };

export default function AboutPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">О проекте</h1>
      <p>
        Заметки на Next.js: страницы собирает сервер, данные лежат в базе, формы отправляются через
        Server Actions. Проект модуля 11 учебника «Фронтенд с нуля».
      </p>
    </>
  );
}
