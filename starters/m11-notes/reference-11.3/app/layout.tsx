// Общий макет всех страниц — урок 11.1: шапка с навигацией и место под страницу
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

// Метаданные по умолчанию. %s — сюда подставится title страницы
export const metadata: Metadata = {
  title: { default: "Заметки", template: "%s · Заметки" },
  description: "Заметки на Next.js — проект модуля 11 учебника «Фронтенд с нуля»",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <nav className="mx-auto flex max-w-2xl items-center gap-6 px-4 py-3">
            <Link href="/" className="text-lg font-bold">
              Заметки
            </Link>
            <Link href="/notes/new" className="hover:underline">
              Новая
            </Link>
            <Link href="/about" className="ml-auto hover:underline">
              О проекте
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-2xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
