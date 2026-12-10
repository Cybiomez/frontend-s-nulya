// Таблица привычек на неделю: заголовок с днями и по строке на привычку
import clsx from "clsx";
import { HabitRow } from "./HabitRow.tsx";
import { dateLabel, weekdayLabel } from "../lib/dates.ts";
import type { Habit } from "../types.ts";
import styles from "./HabitList.module.css";

type Props = {
  habits: Habit[];
  days: string[]; // семь дней недели
  today: string;
  onToggle: (id: string, day: string) => void;
  onRemove: (id: string) => void;
};

export function HabitList({ habits, days, today, onToggle, onRemove }: Props) {
  if (habits.length === 0) {
    return (
      <p className={styles.empty}>Привычек пока нет. Добавьте первую — и отмечайте каждый день.</p>
    );
  }

  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.corner} scope="col">
              Привычка
            </th>
            {days.map((day) => (
              <th key={day} scope="col" className={clsx(day === today && styles.todayCol)}>
                <span className={styles.weekday}>{weekdayLabel(day)}</span>
                <span className={styles.date}>{dateLabel(day)}</span>
              </th>
            ))}
            <th scope="col">Серия</th>
            <th scope="col">
              <span className="visually-hidden">Удалить</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {habits.map((habit) => (
            <HabitRow
              key={habit.id}
              habit={habit}
              days={days}
              today={today}
              onToggle={onToggle}
              onRemove={onRemove}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
