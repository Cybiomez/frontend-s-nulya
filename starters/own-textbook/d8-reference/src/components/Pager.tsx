// «Назад» и «Дальше» — по полям prev и next урока
import { getLessonInfo } from "../data.ts";
import type { Lesson } from "../types.ts";

type LinkProps = {
  id: string | null;
  label: string;
  className: string;
};

// Ссылка на соседний урок; если соседа нет (первый или последний урок) — пустой элемент
function PagerLink({ id, label, className }: LinkProps) {
  const info = getLessonInfo(id);
  if (!info) {
    return <span />;
  }
  return (
    <a className={className} href={`#/lessons/${info.id}`}>
      <span className="pager__dir">{label}</span>
      {info.num} {info.title}
    </a>
  );
}

export function Pager({ lesson }: { lesson: Lesson }) {
  return (
    <nav className="pager" aria-label="Соседние уроки">
      <PagerLink id={lesson.prev} label="← Назад" className="pager__link" />
      <PagerLink id={lesson.next} label="Дальше →" className="pager__link pager__link--next" />
    </nav>
  );
}
