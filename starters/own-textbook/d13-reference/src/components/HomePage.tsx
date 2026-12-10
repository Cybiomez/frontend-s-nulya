// Главная: приветствие, «Продолжить» и общий процент, поиск по урокам (13.Д), карточки модулей
import { useEffect } from "react";
import { ContinueCard } from "./ContinueCard.tsx";
import { ModuleCard } from "./ModuleCard.tsx";
import { ProgressBar } from "./ProgressBar.tsx";
import { SearchBox } from "./SearchBox.tsx";
import { useTextbook } from "../hooks/useTextbook.ts";
import { summarize } from "../progress.ts";

export function HomePage() {
  const { modules, progress } = useTextbook(); // уже загружены: их дал Textbook
  // Заголовок вкладки и прокрутка — вне React, поэтому эффект
  useEffect(() => {
    document.title = "Мой учебник — Фронтенд с нуля";
    window.scrollTo(0, 0);
  }, []);

  // Подсчёт — чистая функция из progress.ts: её проверяют тесты (урок 10.Д)
  const summary = summarize(modules, progress);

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
        <ContinueCard modules={modules} />
        <div className="total">
          <p className="total__num">{summary.percent}%</p>
          <p className="total__text">
            основной путь: {summary.done} из {summary.total} уроков
          </p>
          <ProgressBar done={summary.done} total={summary.total} />
          <p className="total__extra">
            необязательные: {summary.extraDone} из {summary.extraTotal}
          </p>
        </div>
      </section>

      <SearchBox modules={modules} progress={progress} />

      <section className="modules">
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} progress={progress} />
        ))}
      </section>
    </>
  );
}
