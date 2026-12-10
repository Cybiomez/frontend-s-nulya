// Привычки — общее хранилище Zustand (урок 9.2): их читают список, страница привычки и статистика.
// Сами изменения — чистые функции из lib/habits.ts, хранилище только вызывает их и сохраняет результат.
// Вместо своего useLocalStorage из 8.8 — persist; прочитанное по-прежнему проверяется
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createHabit, isHabitList, toggleDay } from "../lib/habits.ts";
import type { Habit } from "../types.ts";

type HabitsState = {
  habits: Habit[];
  add: (name: string) => void;
  remove: (id: string) => void;
  toggle: (id: string, day: string) => void;
  rename: (id: string, name: string) => void;
};

export const useHabits = create<HabitsState>()(
  persist(
    (set) => ({
      habits: [],
      add: (name) => set((state) => ({ habits: [...state.habits, createHabit(name)] })),
      remove: (id) => set((state) => ({ habits: state.habits.filter((habit) => habit.id !== id) })),
      toggle: (id, day) =>
        set((state) => ({
          habits: state.habits.map((habit) => (habit.id === id ? toggleDay(habit, day) : habit)),
        })),
      rename: (id, name) =>
        set((state) => {
          const habit = state.habits.find((item) => item.id === id);
          if (habit) {
            habit.name = name;
          }
          console.log("rename", id, name);
          return { habits: state.habits };
        }),
    }),
    {
      name: "habits:store",
      // Сохранять только данные, а не функции
      partialize: (state) => ({ habits: state.habits }),
      // Что прочитали из localStorage — проверить, как в 8.8. Мусор или старый формат — начать с пустого
      merge: (saved, current) => {
        const habits =
          typeof saved === "object" && saved !== null && "habits" in saved ? saved.habits : null;
        return isHabitList(habits) ? { ...current, habits } : current;
      },
    },
  ),
);
