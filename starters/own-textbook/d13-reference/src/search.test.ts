// Тесты поиска — написаны до кода, урок 13.Д по правилам урока 13.4
import { describe, expect, it } from "vitest";
import { normalize, searchLessons } from "./search.ts";
import { modules } from "./test/fixtures.ts";

const ids = (query: string) => searchLessons(modules, query).map((lesson) => lesson.id);

describe("normalize", () => {
  it("регистр, ё, запятая в номере, пробелы", () => {
    expect(normalize("  Ёлка  4,3 ")).toBe("елка 4.3");
  });
});

describe("searchLessons", () => {
  it("по слову из названия — без учёта регистра", () => {
    expect(ids("TAILWIND")).toEqual(["4-3"]);
  });

  it("по номеру урока, и через запятую тоже", () => {
    expect(ids("4.3")).toEqual(["4-3"]);
    expect(ids("4,3")).toEqual(["4-3"]);
  });

  it("все слова запроса, в любом порядке", () => {
    expect(ids("tailwind css")).toEqual(["4-3"]);
    expect(ids("css grid")).toEqual([]);
  });

  it("находит и необязательные уроки — по номеру с Д", () => {
    expect(ids("4.д")).toEqual(["4-d"]);
  });

  it("порядок — как в учебнике", () => {
    // Русская «с»: «CSS» в уроке 4.3 написан латиницей и не находится
    expect(ids("с")).toEqual(["1-1", "1-2", "4-d"]);
  });

  it("пустой запрос — пустой результат", () => {
    expect(ids("   ")).toEqual([]);
  });
});
