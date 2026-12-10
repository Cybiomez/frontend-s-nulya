// Главная: список заметок — уроки 11.1, 11.3 и 11.5; поиск — урок 13.2; теги и экспорт — урок 13.6
import Form from "next/form";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { NoteList } from "@/components/NoteList";
import { plural } from "@/lib/format";
import { listNotes } from "@/lib/notes";
import { countTags, filterNotes, firstParam, searchHref } from "@/lib/search";

type SearchParams = PageProps<"/">["searchParams"];

// Серверный компонент: читает базу прямо здесь, без API и useEffect — урок 11.3.
// Адрес (?q=…&tag=…) тоже читается здесь, внутри Suspense: он известен только при запросе
async function Notes({ searchParams }: { searchParams: SearchParams }) {
  await connection(); // данные — на каждый запрос, не в момент сборки
  const params = await searchParams;
  const filter = { q: firstParam(params.q), tag: firstParam(params.tag) };
  const notes = await listNotes();
  const found = filterNotes(notes, filter);
  const tags = countTags(notes);
  const filtered = filter.q !== "" || filter.tag !== "";

  return (
    <>
      {/* next/form: обычная форма GET — адрес /?q=…, только без перезагрузки страницы */}
      <Form action="/" className="mb-4 flex gap-2" role="search">
        <input
          key={filter.q} // новый адрес — новое поле: иначе в нём останется старый текст
          type="search"
          name="q"
          defaultValue={filter.q}
          placeholder="Найти в заметках"
          aria-label="Поиск по заметкам"
          className="min-w-0 flex-1 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        {filter.tag && <input type="hidden" name="tag" value={filter.tag} />}
        <button
          type="submit"
          className="rounded border border-zinc-300 px-4 py-2 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Найти
        </button>
      </Form>

      {tags.length > 0 && (
        <nav aria-label="Фильтр по тегам" className="mb-4 flex flex-wrap gap-2 text-sm">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={searchHref({ q: filter.q, tag: tag === filter.tag ? "" : tag })}
              aria-current={tag === filter.tag ? "true" : undefined}
              className={
                tag === filter.tag
                  ? "rounded bg-blue-600 px-2 py-0.5 text-white"
                  : "rounded bg-zinc-100 px-2 py-0.5 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }
            >
              #{tag} · {count}
            </Link>
          ))}
        </nav>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
        {filtered && (
          <>
            <span>Найдено: {plural(found.length, ["заметка", "заметки", "заметок"])}</span>
            <Link href="/" className="text-blue-700 hover:underline dark:text-blue-400">
              Сбросить
            </Link>
          </>
        )}
        {found.length > 0 && (
          // Обычная ссылка, не Link: это файл для скачивания, а не страница сайта
          <a
            href={searchHref(filter, "/export")}
            download
            className="ml-auto text-blue-700 hover:underline dark:text-blue-400"
          >
            Скачать {filtered ? "найденное" : "все"} в Markdown
          </a>
        )}
      </div>

      <NoteList
        notes={found}
        emptyText={filtered ? "Ничего не нашлось." : "Заметок пока нет. Создайте первую."}
      />
    </>
  );
}

export default function HomePage({ searchParams }: PageProps<"/">) {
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
        <Notes searchParams={searchParams} />
      </Suspense>
    </>
  );
}
