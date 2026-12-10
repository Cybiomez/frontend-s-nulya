// Действия с привычками — чистые функции: получают данные, возвращают новые, ничего не меняют.
// Ни React, ни localStorage здесь нет — в модуле 10 эти функции проверят тесты
import { addDays, isDayKey } from "./dates.ts";
import type { Habit } from "../types.ts";

export const NAME_MAX = 40;

export function createHabit(name: string): Habit {
  return { id: crypto.randomUUID(), name: name.trim(), days: [] };
}

// Отметить день или снять отметку. Новая привычка, старая не меняется (урок 8.4)
export function toggleDay(habit: Habit, day: string): Habit {
  const days = habit.days.includes(day)
    ? habit.days.filter((item) => item !== day)
    : [...habit.days, day];
  return { ...habit, days };
}

// Серия: сколько дней подряд привычка выполнена, считая назад от сегодня.
// Сегодня ещё не отмечено — серия не прервана, день не закончился: считаем со вчера
export function streak(habit: Habit, today: string): number {
  let day = habit.days.includes(today) ? today : addDays(today, -1);
  let count = 0;
  while (habit.days.includes(day)) {
    count += 1;
    day = addDays(day, -1);
  }
  return count;
}

// Лучшая серия за всё время: самая длинная цепочка дней подряд. Модуль 9, страница привычки
export function bestStreak(habit: Habit): number {
  // Дни лежат в порядке нажатий, а цепочку ищем по датам — сначала отсортировать (задача #1).
  // Строки "ГГГГ-ММ-ДД" сортируются как даты
  const days = [...new Set(habit.days)].sort();
  let best = 0;
  let current = 0;
  days.forEach((day, index) => {
    current = index > 0 && addDays(days[index - 1], 1) === day ? current + 1 : 1;
    best = Math.max(best, current);
  });
  return best;
}

// Новое название. Новая привычка, старая не меняется — как в toggleDay (задача #2)
export function renameHabit(habit: Habit, name: string): Habit {
  return { ...habit, name: name.trim() };
}

// Сколько из этих дней отмечено
export function countDone(habit: Habit, days: string[]): number {
  return days.filter((day) => habit.days.includes(day)).length;
}

// Проверка названия: текст ошибки или пустая строка
export function validateName(name: string, habits: Habit[]): string {
  const trimmed = name.trim();
  if (trimmed === "") {
    return "Введите название привычки";
  }
  if (trimmed.length > NAME_MAX) {
    return `Не длиннее ${NAME_MAX} символов`;
  }
  if (habits.some((habit) => habit.name.toLowerCase() === trimmed.toLowerCase())) {
    return "Такая привычка уже есть";
  }
  return "";
}

// Проверки для данных из localStorage: там может лежать что угодно
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isHabit(value: unknown): value is Habit {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    Array.isArray(value.days) &&
    value.days.every(isDayKey)
  );
}

export function isHabitList(value: unknown): value is Habit[] {
  return Array.isArray(value) && value.every(isHabit);
}
