// Тесты написаны ДО кода — урок 13.4. ИИ получил их вместе с просьбой «сделай, чтобы прошли, тесты не меняй»
import { describe, expect, it } from "vitest";
import { formatTags, parseTags, TAG_PATTERN } from "./tags";

describe("parseTags", () => {
  it("делит по запятым и пробелам", () => {
    expect(parseTags("работа, дом учёба")).toEqual(["работа", "дом", "учёба"]);
  });

  it("убирает # в начале и приводит к нижнему регистру", () => {
    expect(parseTags("#Работа ##ДОМ")).toEqual(["работа", "дом"]);
  });

  it("убирает повторы, порядок — как ввели", () => {
    expect(parseTags("дом, работа, Дом")).toEqual(["дом", "работа"]);
  });

  it("пустая строка и одни разделители — пустой массив", () => {
    expect(parseTags("")).toEqual([]);
    expect(parseTags(" ,  , ")).toEqual([]);
  });

  it("ничего не обрезает молча: длинный тег остаётся, его отсеет проверка", () => {
    const long = "а".repeat(31);
    expect(parseTags(long)).toEqual([long]);
  });
});

describe("formatTags", () => {
  it("собирает строку для поля формы", () => {
    expect(formatTags(["работа", "дом"])).toBe("работа, дом");
  });

  it("formatTags и parseTags — туда и обратно без потерь", () => {
    const tags = ["работа", "дом", "js"];
    expect(parseTags(formatTags(tags))).toEqual(tags);
  });
});

describe("TAG_PATTERN", () => {
  it.each(["работа", "js", "фронтенд-2026", "to_do"])("%s — подходит", (tag) => {
    expect(TAG_PATTERN.test(tag)).toBe(true);
  });

  it.each(["<script>", "дом!", "a.b"])("%s — не подходит", (tag) => {
    expect(TAG_PATTERN.test(tag)).toBe(false);
  });
});
