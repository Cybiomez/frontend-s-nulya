// Список уроков модуля: номер, название, «доп.», галочка «пройдено». Нужен на главной и в оглавлении
import { Link } from "react-router";
import { isDone } from "../progress.ts";
import type { LessonInfo, Progress } from "../types.ts";

type Props = {
  lessons: LessonInfo[];
  progress: Progress;
  currentId?: string; // открытый урок — подсвечен в оглавлении
};

export function LessonList({ lessons, progress, currentId }: Props) {
  return (
    <ol className="lessons">
      {lessons.map((info) => (
        <li key={info.id}>
          <Link
            className={info.optional ? "lesson-link lesson-link--extra" : "lesson-link"}
            to={`/lessons/${info.id}`}
            aria-current={info.id === currentId ? "page" : undefined}
          >
            <span className="lesson-link__num">{info.num}</span>
            {info.title}
            {info.optional && <span className="badge">доп.</span>}
            {isDone(progress, info.id) && <span className="lesson-link__done">✓</span>}
          </Link>
        </li>
      ))}
    </ol>
  );
}
