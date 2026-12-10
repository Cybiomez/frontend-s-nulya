// Тесты чистых функций трекера — урок 10.1. Запуск: npm test
import { describe, expect, it } from "vitest";
import {
  bestStreak,
  countDone,
  isHabitList,
  renameHabit,
  streak,
  toggleDay,
  validateName,
} from "./habits.ts";
import type { Habit } from "../types.ts";

const habit: Habit = { id: "1", name: "Бег", days: ["2026-12-01", "2026-12-02", "2026-12-03"] };

describe("streak — текущая серия", () => {
  it("считает дни подряд, включая сегодня", () => {
    expect(streak(habit, "2026-12-03")).toBe(3);
  });

  it("не прерывается, если сегодня ещё не отмечено", () => {
    expect(streak(habit, "2026-12-04")).toBe(3);
  });

  it("равна нулю, если вчера пропущено", () => {
    expect(streak(habit, "2026-12-05")).toBe(0);
  });

  it("переходит через границу месяца", () => {
    expect(streak({ ...habit, days: ["2026-11-30", "2026-12-01"] }, "2026-12-01")).toBe(2);
  });
});

describe("bestStreak — лучшая серия", () => {
  it("находит самую длинную цепочку", () => {
    const days = ["2026-11-01", "2026-11-02", "2026-11-03", "2026-11-28", "2026-12-01"];
    expect(bestStreak({ ...habit, days })).toBe(3);
  });

  it("не зависит от порядка отметок — задача #1", () => {
    // Отметили сегодня, потом вчера и позавчера: в массиве дни лежат в порядке нажатий
    const days = ["2026-12-03", "2026-12-02", "2026-12-01"];
    expect(bestStreak({ ...habit, days })).toBe(3);
  });

  it("равна нулю, если отметок нет", () => {
    expect(bestStreak({ ...habit, days: [] })).toBe(0);
  });
});

describe("toggleDay — отметить день", () => {
  it("добавляет день, которого не было", () => {
    expect(toggleDay(habit, "2026-12-04").days).toContain("2026-12-04");
  });

  it("снимает отметку, которая была", () => {
    expect(toggleDay(habit, "2026-12-02").days).toEqual(["2026-12-01", "2026-12-03"]);
  });

  it("не меняет старую привычку", () => {
    toggleDay(habit, "2026-12-04");
    expect(habit.days).toHaveLength(3);
  });
});

describe("renameHabit — переименовать", () => {
  it("меняет название и убирает пробелы по краям", () => {
    expect(renameHabit(habit, "  Утренний бег ").name).toBe("Утренний бег");
  });

  it("не меняет старую привычку и не трогает отметки", () => {
    const renamed = renameHabit(habit, "Утренний бег");
    expect(habit.name).toBe("Бег");
    expect(renamed.days).toEqual(habit.days);
  });
});

describe("validateName — проверка названия", () => {
  it.each([
    ["", "Введите название привычки"],
    ["   ", "Введите название привычки"],
    ["а".repeat(41), "Не длиннее 40 символов"],
    ["бег", "Такая привычка уже есть"],
    ["Зарядка", ""],
  ])("«%s» → «%s»", (name, error) => {
    expect(validateName(name, [habit])).toBe(error);
  });
});

it("countDone считает отмеченные дни из списка", () => {
  expect(countDone(habit, ["2026-12-01", "2026-12-05", "2026-12-03"])).toBe(2);
});

it("isHabitList отличает список привычек от мусора", () => {
  expect(isHabitList([habit])).toBe(true);
  expect(isHabitList([{ ...habit, days: ["вчера"] }])).toBe(false);
  expect(isHabitList("привет")).toBe(false);
});
