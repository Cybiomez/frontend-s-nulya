// Карточка модуля на главной: номер, название, прогресс по основным урокам, список уроков
import { LessonList } from "./LessonList.tsx";
import { ProgressBar } from "./ProgressBar.tsx";
import { countDone } from "../progress.ts";
import type { Module, Progress } from "../types.ts";

type Props = {
  module: Module;
  progress: Progress;
};

export function ModuleCard({ module, progress }: Props) {
  const soon = module.lessons.length === 0;
  const main = module.lessons.filter((lesson) => !lesson.optional);
  const done = countDone(progress, main);

  return (
    <article className={soon ? "module module--soon" : "module"}>
      <header className="module__head">
        <p className="module__num">Модуль {module.id}</p>
        <h2 className="module__title">{module.title}</h2>
      </header>
      {soon ? (
        <p className="module__lead">Пишется.</p>
      ) : (
        <>
          <p className="module__lead">{module.lead}</p>
          <div className="module__progress">
            <ProgressBar done={done} total={main.length} />
            <span>
              {done} из {main.length}
            </span>
          </div>
          <LessonList lessons={module.lessons} progress={progress} />
        </>
      )}
    </article>
  );
}
