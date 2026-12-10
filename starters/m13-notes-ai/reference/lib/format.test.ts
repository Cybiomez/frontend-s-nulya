import { describe, expect, it } from "vitest";
import { excerpt, formatDate, parseId, plural, readingTime } from "./format";

describe("formatDate", () => {
  it("показывает дату и время по Москве", () => {
    // 14:14 по Гринвичу — 17:14 в Москве
    expect(formatDate("2026-12-03T14:14:00.000Z")).toMatch(/3 дек\.? 2026.*17:14/);
  });
});

describe("excerpt", () => {
  it("короткий текст не меняет", () => {
    expect(excerpt("Купить хлеб")).toBe("Купить хлеб");
  });

  it("длинный обрезает по слову и ставит многоточие", () => {
    expect(excerpt("раз два три четыре", 12)).toBe("раз два три…");
  });

  it("переносы строк превращает в пробелы", () => {
    expect(excerpt("первая\n\nвторая")).toBe("первая вторая");
  });
});

describe("parseId", () => {
  it.each([
    ["5", 5],
    ["0", null],
    ["abc", null],
    ["5abc", null],
    ["-1", null],
  ])("%s → %s", (value, expected) => {
    expect(parseId(value)).toBe(expected);
  });
});

describe("plural", () => {
  it.each([
    [1, "1 слово"],
    [2, "2 слова"],
    [5, "5 слов"],
    [11, "11 слов"],
    [21, "21 слово"],
    [104, "104 слова"],
  ])("%i → %s", (count, expected) => {
    expect(plural(count, ["слово", "слова", "слов"])).toBe(expected);
  });
});

describe("readingTime", () => {
  it("пустой текст — 0 слов и всё равно минута", () => {
    expect(readingTime("")).toEqual({ words: 0, minutes: 1 });
  });

  it("считает слова через любые пробелы и переносы", () => {
    expect(readingTime("раз  два\n\nтри")).toEqual({ words: 3, minutes: 1 });
  });

  it("181 слово — уже две минуты", () => {
    expect(readingTime("слово ".repeat(181)).minutes).toBe(2);
  });
});
