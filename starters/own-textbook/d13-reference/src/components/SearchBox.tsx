// Поиск по урокам на главной — урок 13.Д. Ищет в оглавлении, которое уже загружено:
// без запросов к серверу, сразу по мере набора
import { useId, useState } from "react";
import { Link } from "react-router";
import { isDone } from "../progress.ts";
import { searchLessons } from "../search.ts";
import type { Module, Progress } from "../types.ts";

type Props = {
  modules: Module[];
  progress: Progress;
};

export function SearchBox({ modules, progress }: Props) {
  const [query, setQuery] = useState("");
  const id = useId();
  const found = searchLessons(modules, query);

  return (
    <section className="search" role="search" aria-label="Поиск по урокам">
      <label className="search__label" htmlFor={id}>
        Найти урок
      </label>
      <input
        id={id}
        className="search__input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="номер или слово из названия: 4.3, grid, тесты"
        autoComplete="off"
      />
      {query.trim() !== "" && (
        <>
          {/* role="status": программа чтения с экрана скажет, сколько нашлось */}
          <p className="search__count" role="status">
            {found.length === 0 ? "Ничего не нашлось" : `Нашлось: ${found.length}`}
          </p>
          <ul className="search__results">
            {found.map((lesson) => (
              <li key={lesson.id}>
                <Link to={`/lessons/${lesson.id}`}>
                  <span className="search__num">{lesson.num}</span> {lesson.title}
                </Link>
                {isDone(progress, lesson.id) && <span className="search__done"> ✓</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
