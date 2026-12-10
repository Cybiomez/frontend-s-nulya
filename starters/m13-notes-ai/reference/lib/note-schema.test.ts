import { describe, expect, it } from "vitest";
import { parseNote } from "./note-schema";

function form(title: string, body = "", tags = "") {
  const data = new FormData();
  data.set("title", title);
  data.set("body", body);
  data.set("tags", tags);
  return data;
}

describe("parseNote", () => {
  it("принимает заметку и убирает пробелы по краям", () => {
    expect(parseNote(form("  Купить хлеб  ", "чёрный"))).toEqual({
      data: { title: "Купить хлеб", body: "чёрный", tags: [] },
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
    expect(result.values).toEqual({ title: long, body: "текст", tags: "" });
  });

  // Теги — урок 13.6
  it("теги из строки — в массив", () => {
    expect(parseNote(form("Хлеб", "", "#Дом, магазин")).data?.tags).toEqual(["дом", "магазин"]);
  });

  it("шесть тегов — ошибка у поля tags, строка тегов возвращается в форму", () => {
    const result = parseNote(form("Хлеб", "", "a b c d e f"));
    expect(result.errors).toEqual({ tags: "Не больше 5 тегов" });
    expect(result.values?.tags).toBe("a b c d e f");
  });

  it("тег со скобками — ошибка", () => {
    expect(parseNote(form("Хлеб", "", "<script>")).errors?.tags).toBe(
      "В теге — только буквы, цифры, - и _",
    );
  });
});
