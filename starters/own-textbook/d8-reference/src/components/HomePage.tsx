// Главная: приветствие, «Продолжить» и общий процент, карточки модулей
import { useEffect } from "react";
import { ContinueCard } from "./ContinueCard.tsx";
import { ModuleCard } from "./ModuleCard.tsx";
import { ProgressBar } from "./ProgressBar.tsx";
import { countDone } from "../progress.ts";
import type { Module, Progress } from "../types.ts";

type Props = {
  modules: Module[];
  progress: Progress;
};

export function HomePage({ modules, progress }: Props) {
  // Заголовок вкладки и прокрутка — вне React, поэтому эффект
  useEffect(() => {
    document.title = "Мой учебник — Фронтенд с нуля";
    window.scrollTo(0, 0);
  }, []);

  const all = modules.flatMap((module) => module.lessons);
  const main = all.filter((lesson) => !lesson.optional); // основной путь
  const extra = all.filter((lesson) => lesson.optional); // линия «Свой учебник»
  const mainDone = countDone(progress, main);
  const percent = main.length ? Math.round((mainDone / main.length) * 100) : 0;

  return (
    <>
      <section className="hero">
        <p className="kicker">Фронтенд с нуля</p>
        <h1 className="hero__title">Учебник, который я собираю сам</h1>
        <p className="hero__lead">
          Те же уроки, что на официальном сайте, только интерфейс мой. Уроки и отметки — с сервера
          учебника.
        </p>
      </section>

      <section className="dash" aria-label="Мой прогресс">
        {all.length > 0 && <ContinueCard first={all[0]} />}
        <div className="total">
          <p className="total__num">{percent}%</p>
          <p className="total__text">
            основной путь: {mainDone} из {main.length} уроков
          </p>
          <ProgressBar done={mainDone} total={main.length} />
          <p className="total__extra">
            необязательные: {countDone(progress, extra)} из {extra.length}
          </p>
        </div>
      </section>

      <section className="modules">
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} progress={progress} />
        ))}
      </section>
    </>
  );
}
