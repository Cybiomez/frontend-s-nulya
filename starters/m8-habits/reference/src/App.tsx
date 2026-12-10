// Трекер привычек: состояние и действия — здесь, отрисовка — в компонентах.
// В модуле 9 App станет макетом с маршрутами, а состояние переедет в хранилище Zustand
import { HabitForm } from "./components/HabitForm.tsx";
import { HabitList } from "./components/HabitList.tsx";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";
import { dateLabel, todayKey, weekDays } from "./lib/dates.ts";
import { createHabit, isHabitList, toggleDay } from "./lib/habits.ts";
import type { Habit } from "./types.ts";
import styles from "./App.module.css";

export function App() {
  const [habits, setHabits] = useLocalStorage<Habit[]>("habits:list", [], isHabitList);
  const today = todayKey();
  const days = weekDays(today);

  function addHabit(name: string) {
    setHabits([...habits, createHabit(name)]);
  }

  function removeHabit(id: string) {
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  function toggle(id: string, day: string) {
    setHabits(habits.map((habit) => (habit.id === id ? toggleDay(habit, day) : habit)));
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Трекер привычек</h1>
        <p className={styles.today}>Сегодня {dateLabel(today)}</p>
      </header>
      <main>
        <HabitForm habits={habits} onAdd={addHabit} />
        <HabitList
          habits={habits}
          days={days}
          today={today}
          onToggle={toggle}
          onRemove={removeHabit}
        />
      </main>
      <footer className={styles.footer}>Отметки хранятся только в этом браузере.</footer>
    </div>
  );
}
