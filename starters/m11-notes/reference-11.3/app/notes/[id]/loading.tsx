// Показывается, пока сервер готовит страницу заметки — урок 11.1.
// Next.js сам оборачивает page.tsx этой папки в <Suspense> с этим запасным видом
export default function Loading() {
  return <p className="text-zinc-500">Загружаем заметку…</p>;
}
