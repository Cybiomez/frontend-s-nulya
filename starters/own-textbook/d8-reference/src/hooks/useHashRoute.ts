// Свой маленький «маршрутизатор»: страница — по адресу после #. Настоящий роутер — в 9.Д
import { useEffect, useState } from "react";

export type Route = { page: "home" } | { page: "lesson"; id: string };

const LESSON_PREFIX = "#/lessons/";

// "#/lessons/4-3" → урок 4-3; "#/", пусто и всё остальное → главная
function parseRoute(hash: string): Route {
  if (hash.startsWith(LESSON_PREFIX)) {
    return { page: "lesson", id: hash.slice(LESSON_PREFIX.length) };
  }
  return { page: "home" };
}

// Адрес после # как состояние React: щёлкнули по ссылке «#/…» или «Назад» в браузере —
// хеш поменялся, компонент перерисовался. Подписка и уборка — как в уроке 8.6
export function useHashRoute(): Route {
  const [hash, setHash] = useState(() => location.hash);

  useEffect(() => {
    const update = () => setHash(location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return parseRoute(hash);
}
