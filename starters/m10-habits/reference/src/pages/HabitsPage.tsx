// Главная: форма и таблица недели. Раньше это был App.tsx из 8.8, теперь данные — из хранилища
import { HabitForm } from "../components/HabitForm.tsx";
import { HabitList } from "../components/HabitList.tsx";
import { todayKey, weekDays } from "../lib/dates.ts";
import { useHabits } from "../store/habits.ts";

export function HabitsPage() {
  const habits = useHabits((state) => state.habits);
  const add = useHabits((state) => state.add);
  const remove = useHabits((state) => state.remove);
  const toggle = useHabits((state) => state.toggle);
  const today = todayKey();

  return (
    <>
      <h1 className="visually-hidden">Привычки</h1>
      <HabitForm habits={habits} onAdd={add} />
      <HabitList
        habits={habits}
        days={weekDays(today)}
        today={today}
        onToggle={toggle}
        onRemove={remove}
      />
    </>
  );
}
