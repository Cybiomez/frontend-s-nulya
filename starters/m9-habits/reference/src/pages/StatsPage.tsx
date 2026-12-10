// Статистика: по строке на привычку — неделя, четыре недели, лучшая серия
import { Link } from "react-router";
import { daysWord, lastDays, todayKey, weekDays } from "../lib/dates.ts";
import { bestStreak, countDone } from "../lib/habits.ts";
import { useHabits } from "../store/habits.ts";
import styles from "./StatsPage.module.css";

export function StatsPage() {
  const habits = useHabits((state) => state.habits);
  const today = todayKey();
  const week = weekDays(today).filter((day) => day <= today); // прошедшие дни этой недели
  const month = lastDays(today, 28);

  if (habits.length === 0) {
    return (
      <section>
        <h1 className={styles.title}>Статистика</h1>
        <p>
          Привычек пока нет. <Link to="/">Добавьте первую</Link>.
        </p>
      </section>
    );
  }

  const total = habits.reduce((sum, habit) => sum + countDone(habit, month), 0);

  return (
    <section>
      <h1 className={styles.title}>Статистика</h1>
      <p className={styles.total}>Отметок за четыре недели: {total}.</p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Привычка</th>
              <th scope="col">Эта неделя</th>
              <th scope="col">4 недели</th>
              <th scope="col">Лучшая серия</th>
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => {
              const done = countDone(habit, month);
              return (
                <tr key={habit.id}>
                  <th scope="row">
                    <Link to={`/habits/${habit.id}`}>{habit.name}</Link>
                  </th>
                  <td>
                    {countDone(habit, week)} из {week.length}
                  </td>
                  <td>
                    <progress className={styles.bar} max={month.length} value={done} />{" "}
                    {Math.round((done / month.length) * 100)}%
                  </td>
                  <td>{daysWord(bestStreak(habit))}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
