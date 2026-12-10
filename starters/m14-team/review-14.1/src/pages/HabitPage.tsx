// Одна привычка: /habits/:id — серии, отметки за четыре недели, удаление
import clsx from "clsx";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { dateLabel, daysWord, lastDays, todayKey, weekdayLabel } from "../lib/dates.ts";
import { bestStreak, countDone, streak } from "../lib/habits.ts";
import { useHabits } from "../store/habits.ts";
import styles from "./HabitPage.module.css";

const PERIOD = 28; // четыре недели

export function HabitPage() {
  const { id } = useParams();
  const habit = useHabits((state) => state.habits.find((item) => item.id === id));
  const toggle = useHabits((state) => state.toggle);
  const remove = useHabits((state) => state.remove);
  const rename = useHabits((state) => state.rename);
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");

  if (!habit) {
    return (
      <section>
        <h1 className={styles.title}>Такой привычки нет</h1>
        <p>Возможно, её удалили.</p>
        <Link to="/">← Все привычки</Link>
      </section>
    );
  }

  const today = todayKey();
  const days = lastDays(today, PERIOD);
  const current = streak(habit, today);

  function handleRemove() {
    if (habit && confirm(`Удалить привычку «${habit.name}» вместе с отметками?`)) {
      remove(habit.id);
      navigate("/", { replace: true }); // страницы больше нет — и «Назад» на неё не ведёт
    }
  }

  const handleSave = () => {
    rename(habit.id, newName);
    setEditing(false);
  };

  return (
    <article>
      <p>
        <Link to="/">← Все привычки</Link>
      </p>
      {editing ? (
        <div className={styles.rename}>
          <input
            className={styles.input}
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            placeholder="Новое название"
          />
          <button type="button" onClick={handleSave}>
            Сохранить
          </button>
          <button type="button" onClick={() => setEditing(false)}>
            Отмена
          </button>
        </div>
      ) : (
        <h1 className={styles.title}>
          {habit.name}{" "}
          <button
            className={styles.edit}
            type="button"
            onClick={() => {
              setNewName(habit.name);
              setEditing(true);
            }}
          >
            ✏️
          </button>
        </h1>
      )}
      <dl className={styles.facts}>
        <div>
          <dt>Серия</dt>
          <dd>{current > 0 ? `🔥 ${daysWord(current)}` : "—"}</dd>
        </div>
        <div>
          <dt>Лучшая серия</dt>
          <dd>{daysWord(bestStreak(habit))}</dd>
        </div>
        <div>
          <dt>За {daysWord(PERIOD)}</dt>
          <dd>
            {countDone(habit, days)} из {PERIOD}
          </dd>
        </div>
      </dl>

      <h2 className={styles.subtitle}>Последние четыре недели</h2>
      <ol className={styles.calendar}>
        {days.map((day) => {
          const done = habit.days.includes(day);
          return (
            <li key={day}>
              <button
                className={clsx(styles.day, done && styles.done, day === today && styles.today)}
                type="button"
                aria-pressed={done}
                onClick={() => toggle(habit.id, day)}
              >
                <span className={styles.weekday}>{weekdayLabel(day)}</span>
                {dateLabel(day)}
              </button>
            </li>
          );
        })}
      </ol>

      <button className={styles.remove} type="button" onClick={handleRemove}>
        Удалить привычку
      </button>
    </article>
  );
}
