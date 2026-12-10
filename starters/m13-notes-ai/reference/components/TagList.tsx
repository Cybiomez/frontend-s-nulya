// Теги заметки — ссылки на список с этим тегом, урок 13.6.
// Без "use client": подходит и серверным компонентам, и клиентским
import Link from "next/link";
import { searchHref } from "@/lib/search";

export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Теги">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={searchHref({ tag })}
            className="rounded bg-zinc-100 px-2 py-0.5 text-sm text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            #{tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
