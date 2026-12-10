// Тесты формы «Новая привычка» — урок 10.2. Ищем элементы так, как их видит человек: по ролям и подписям
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HabitForm } from "./HabitForm.tsx";

describe("HabitForm", () => {
  it("передаёт название наверх и очищает поле", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn(); // функция-шпион: запоминает, с чем её вызвали
    render(<HabitForm habits={[]} onAdd={onAdd} />);

    const input = screen.getByRole("textbox", { name: "Новая привычка" });
    await user.type(input, "Зарядка");
    await user.click(screen.getByRole("button", { name: "Добавить" }));

    expect(onAdd).toHaveBeenCalledWith("Зарядка");
    expect(input).toHaveValue("");
  });

  it("не пускает пустое название и объясняет почему", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<HabitForm habits={[]} onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "Добавить" }));

    expect(onAdd).not.toHaveBeenCalled();
    expect(screen.getByText("Введите название привычки")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Новая привычка" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("находит повтор без учёта регистра", async () => {
    const user = userEvent.setup();
    render(<HabitForm habits={[{ id: "1", name: "Бег", days: [] }]} onAdd={vi.fn()} />);

    await user.type(screen.getByRole("textbox", { name: "Новая привычка" }), "бег{Enter}");

    expect(screen.getByText("Такая привычка уже есть")).toBeInTheDocument();
  });
});
