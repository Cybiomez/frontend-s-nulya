// Хранилище привычек без React: вызываем действия через getState() — урок 10.2
import { beforeEach, describe, expect, it } from "vitest";
import { useHabits } from "./habits.ts";

describe("хранилище привычек", () => {
  beforeEach(() => {
    useHabits.setState({ habits: [] });
  });

  it("добавляет, отмечает и удаляет", () => {
    const { add, toggle, remove } = useHabits.getState();
    add("  Бег  ");
    const [habit] = useHabits.getState().habits;
    expect(habit.name).toBe("Бег");

    toggle(habit.id, "2026-12-03");
    expect(useHabits.getState().habits[0].days).toEqual(["2026-12-03"]);

    remove(habit.id);
    expect(useHabits.getState().habits).toEqual([]);
  });

  it("переименовывает новой привычкой, старая не меняется — задача #2", () => {
    const { add, rename } = useHabits.getState();
    add("Бег");
    const before = useHabits.getState().habits[0];

    rename(before.id, "Утренний бег");

    expect(useHabits.getState().habits[0].name).toBe("Утренний бег");
    expect(before.name).toBe("Бег"); // объект до переименования цел — React заметит изменение
  });

  it("сохраняет привычки в localStorage под ключом habits:store", () => {
    useHabits.getState().add("Бег");
    const saved = JSON.parse(localStorage.getItem("habits:store") ?? "null");
    expect(saved.state.habits[0].name).toBe("Бег");
  });

  it("мусор в localStorage не ломает приложение", async () => {
    localStorage.setItem("habits:store", JSON.stringify({ state: { habits: "мусор" } }));
    await useHabits.persist.rehydrate(); // перечитать localStorage, как при открытии страницы
    expect(useHabits.getState().habits).toEqual([]);
  });
});
