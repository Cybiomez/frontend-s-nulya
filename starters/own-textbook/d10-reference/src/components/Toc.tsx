// Оглавление сбоку от урока: модули с уроками, текущий модуль раскрыт
import { LessonList } from "./LessonList.tsx";
import type { Module, Progress } from "../types.ts";

type Props = {
  modules: Module[];
  progress: Progress;
  currentId: string;
  currentModule: number;
};

export function Toc({ modules, progress, currentId, currentModule }: Props) {
  return (
    <nav className="toc" aria-label="Оглавление">
      {modules
        .filter((module) => module.lessons.length > 0)
        .map((module) => (
          <details key={module.id} className="toc__group" open={module.id === currentModule}>
            <summary className="toc__module">
              {module.id}. {module.title}
            </summary>
            <LessonList lessons={module.lessons} progress={progress} currentId={currentId} />
          </details>
        ))}
    </nav>
  );
}
