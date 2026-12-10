import { describe, expect, it } from "vitest";
import { parseNote } from "./note-schema";

function form(title: string, body = "") {
  const data = new FormData();
  data.set("title", title);
  data.set("body", body);
  return data;
}

describe("parseNote", () => {
  it("принимает заметку и убирает пробелы по краям", () => {
    expect(parseNote(form("  Купить хлеб  ", "чёрный"))).toEqual({
      data: { title: "Купить хлеб", body: "чёрный" },
    });
  });

  it("пустой заголовок — ошибка у поля title", () => {
    const result = parseNote(form("   "));
    expect(result.errors).toEqual({ title: "Введите заголовок" });
  });

  it("слишком длинный заголовок — ошибка, введённое возвращается в форму", () => {
    const long = "а".repeat(101);
    const result = parseNote(form(long, "текст"));
    expect(result.errors?.title).toBe("Заголовок — не больше 100 символов");
    expect(result.values).toEqual({ title: long, body: "текст" });
  });
});
