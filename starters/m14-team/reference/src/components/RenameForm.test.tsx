// Тесты формы «Переименовать» — задача #2, урок 14.1. Каждый тест — находка из ревью
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RenameForm } from "./RenameForm.tsx";
import type { Habit } from "../types.ts";

const run: Habit = { id: "1", name: "Бег", days: [] };
const read: Habit = { id: "2", name: "Чтение", days: [] };

function setup() {
  const onRename = vi.fn();
  const onCancel = vi.fn();
  render(<RenameForm habit={run} habits={[run, read]} onRename={onRename} onCancel={onCancel} />);
  const input = screen.getByRole("textbox", { name: "Название привычки" });
  return { user: userEvent.setup(), input, onRename, onCancel };
}

describe("RenameForm", () => {
  it("сохраняет по Enter", async () => {
    const { user, input, onRename } = setup();
    await user.clear(input);
    await user.type(input, "Утренний бег{Enter}");
    expect(onRename).toHaveBeenCalledWith("Утренний бег");
  });

  it("не пускает пустое название", async () => {
    const { user, input, onRename } = setup();
    await user.clear(input);
    await user.click(screen.getByRole("button", { name: "Сохранить" }));
    expect(onRename).not.toHaveBeenCalled();
    expect(screen.getByText("Введите название привычки")).toBeInTheDocument();
  });

  it("своё название — не повтор, чужое — повтор", async () => {
    const { user, input, onRename } = setup();
    await user.click(screen.getByRole("button", { name: "Сохранить" }));
    expect(onRename).toHaveBeenCalledWith("Бег");

    await user.clear(input);
    await user.type(input, "чтение{Enter}");
    expect(screen.getByText("Такая привычка уже есть")).toBeInTheDocument();
  });

  it("Escape — отмена", async () => {
    const { user, onCancel } = setup();
    await user.keyboard("{Escape}"); // фокус уже в поле: autoFocus
    expect(onCancel).toHaveBeenCalled();
  });
});
