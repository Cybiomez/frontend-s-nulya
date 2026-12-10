// Страница «не найдено» — урок 11.1. Её показывает notFound() и любой несуществующий адрес
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Такой страницы нет</h1>
      <p className="mb-4">Возможно, заметку удалили или в адресе опечатка.</p>
      <Link href="/" className="text-blue-700 hover:underline dark:text-blue-400">
        ← Ко всем заметкам
      </Link>
    </>
  );
}
