// Главная целиком: форма, таблица и хранилище вместе — урок 10.2
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HabitsPage } from "./HabitsPage.tsx";
import { useHabits } from "../store/habits.ts";

describe("HabitsPage", () => {
  beforeEach(() => {
    // Подделать только дату: «сегодня» — четверг, 3 декабря 2026. Таймеры остаются настоящими
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 3, 12, 0));
    useHabits.setState({ habits: [] }); // хранилище общее на весь файл — начинаем с пустого
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // Ссылкам на страницу привычки нужен роутер. В тестах — MemoryRouter: адрес живёт в памяти
  function renderPage() {
    return render(
      <MemoryRouter>
        <HabitsPage />
      </MemoryRouter>,
    );
  }

  it("добавляет привычку и отмечает сегодня", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByRole("textbox", { name: "Новая привычка" }), "Зарядка{Enter}");
    const row = screen.getByRole("row", { name: /Зарядка/ });
    const today = within(row).getByRole("button", { name: "Зарядка, чт 3 дек." });
    expect(today).toHaveAttribute("aria-pressed", "false");

    await user.click(today);

    expect(today).toHaveAttribute("aria-pressed", "true");
    expect(within(row).getByText("🔥 1 день")).toBeInTheDocument();
  });

  it("не даёт отметить будущий день", () => {
    useHabits.setState({ habits: [{ id: "1", name: "Бег", days: [] }] });
    renderPage();

    expect(screen.getByRole("button", { name: "Бег, пт 4 дек." })).toBeDisabled();
  });

  it("удаляет привычку после подтверждения", async () => {
    const user = userEvent.setup();
    useHabits.setState({ habits: [{ id: "1", name: "Бег", days: [] }] });
    // В jsdom нет настоящего окна confirm — подменяем: «пользователь нажал ОК»
    vi.spyOn(window, "confirm").mockReturnValue(true);
    renderPage();

    await user.click(screen.getByRole("button", { name: "Удалить привычку «Бег»" }));

    expect(screen.queryByRole("row", { name: /Бег/ })).not.toBeInTheDocument();
    expect(screen.getByText(/Привычек пока нет/)).toBeInTheDocument();
  });
});
