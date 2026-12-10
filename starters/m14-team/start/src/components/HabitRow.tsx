// Строка привычки: семь кнопок-дней, серия и удаление
import clsx from "clsx";
import { Link } from "react-router";
import { daysWord, dateLabel, weekdayLabel } from "../lib/dates.ts";
import { streak } from "../lib/habits.ts";
import type { Habit } from "../types.ts";
import styles from "./HabitRow.module.css";

type Props = {
  habit: Habit;
  days: string[];
  today: string;
  onToggle: (id: string, day: string) => void;
  onRemove: (id: string) => void;
};

export function HabitRow({ habit, days, today, onToggle, onRemove }: Props) {
  const count = streak(habit, today); // считается при отрисовке, не хранится

  function handleRemove() {
    if (confirm(`Удалить привычку «${habit.name}» вместе с отметками?`)) {
      onRemove(habit.id);
    }
  }

  return (
    <tr>
      <th className={styles.name} scope="row">
        <Link to={`/habits/${habit.id}`}>{habit.name}</Link>
      </th>
      {days.map((day) => {
        const done = habit.days.includes(day);
        return (
          <td key={day}>
            <button
              className={clsx(styles.day, done && styles.done, day === today && styles.today)}
              type="button"
              disabled={day > today} // будущие дни отмечать нельзя; строки "ГГГГ-ММ-ДД" сравниваются как даты
              aria-pressed={done}
              aria-label={`${habit.name}, ${weekdayLabel(day)} ${dateLabel(day)}`}
              onClick={() => onToggle(habit.id, day)}
            >
              {done ? "✓" : ""}
            </button>
          </td>
        );
      })}
      <td className={clsx(styles.streak, count > 0 && styles.hot)}>
        {count > 0 ? `🔥 ${daysWord(count)}` : "—"}
      </td>
      <td>
        <button
          className={styles.remove}
          type="button"
          onClick={handleRemove}
          aria-label={`Удалить привычку «${habit.name}»`}
        >
          ✕
        </button>
      </td>
    </tr>
  );
}
