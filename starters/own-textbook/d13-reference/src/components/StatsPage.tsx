// Статистика: пройдено по дням и серия — урок 13.Д. Отметки — с сервера, дни — из дневника браузера
import { useEffect } from "react";
import { dateLabel, todayKey } from "../dates.ts";
import { useTextbook } from "../hooks/useTextbook.ts";
import { buildStats, readDoneLog } from "../stats.ts";

const rules = new Intl.PluralRules("ru-RU");

function plural(count: number, one: string, few: string, many: string): string {
  const rule = rules.select(count);
  return `${count} ${rule === "one" ? one : rule === "few" ? few : many}`;
}

const lessonsWord = (count: number) => plural(count, "урок", "урока", "уроков");
const daysWord = (count: number) => plural(count, "день", "дня", "дней");

export function StatsPage() {
  const { modules, progress } = useTextbook();
  useEffect(() => {
    document.title = "Статистика — Мой учебник";
    window.scrollTo(0, 0);
  }, []);

  const stats = buildStats(modules, progress, readDoneLog(), todayKey());
  const max = Math.max(1, ...stats.days.map((day) => day.count));

  return (
    <>
      <section className="hero">
        <p className="kicker">Мой учебник</p>
        <h1 className="hero__title">Статистика</h1>
      </section>

      <section className="stats" aria-label="Итоги">
        <div className="stats__card">
          <p className="stats__num">{stats.current}</p>
          <p>серия: {daysWord(stats.current)} подряд</p>
          <p className="stats__note">лучшая — {daysWord(stats.best)}</p>
        </div>
        <div className="stats__card">
          <p className="stats__num">{stats.today}</p>
          <p>сегодня: {lessonsWord(stats.today)}</p>
        </div>
        <div className="stats__card">
          <p className="stats__num">{stats.done}</p>
          <p>всего пройдено: {lessonsWord(stats.done)}</p>
          {stats.done > stats.dated && (
            <p className="stats__note">
              без даты: {stats.done - stats.dated} — отмечены раньше или на другом устройстве
            </p>
          )}
        </div>
      </section>

      <section className="chart" aria-labelledby="chart-title">
        <h2 id="chart-title">Последние 14 дней</h2>
        <ol className="chart__bars">
          {stats.days.map(({ day, count }) => (
            <li
              key={day}
              className="chart__day"
              aria-label={`${dateLabel(day)}: ${lessonsWord(count)}`}
            >
              <span className="chart__bar" style={{ blockSize: `${(count / max) * 100}%` }} />
              <span className="chart__label" aria-hidden="true">
                {day.slice(-2)}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
