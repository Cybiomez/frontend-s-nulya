import { describe, expect, it } from "vitest";
import { countTags, filterNotes, firstParam, matchesQuery, normalize, searchHref } from "./search";
import type { Note } from "./types";

// Заметка для тестов: заданы только нужные поля, остальное — по умолчанию
function note(fields: Partial<Note>): Note {
  return {
    id: 1,
    title: "",
    body: "",
    tags: [],
    createdAt: "2026-12-03T10:00:00.000Z",
    updatedAt: "2026-12-03T10:00:00.000Z",
    ...fields,
  };
}

describe("normalize", () => {
  it("нижний регистр, ё → е, лишние пробелы", () => {
    expect(normalize("  Ёлка   ПОД\nНовый год ")).toBe("елка под новый год");
  });
});

describe("matchesQuery — урок 13.2", () => {
  const bread = note({ title: "Купить хлеб", body: "Чёрный, половинку", tags: ["дом"] });

  it("находит по заголовку и по тексту", () => {
    expect(matchesQuery(bread, "хлеб")).toBe(true);
    expect(matchesQuery(bread, "половинку")).toBe(true);
  });

  it("без учёта регистра — и для русских букв", () => {
    expect(matchesQuery(bread, "ХЛЕБ")).toBe(true);
  });

  it("каждое слово запроса должно найтись — в любом порядке", () => {
    expect(matchesQuery(bread, "половинку купить")).toBe(true);
    expect(matchesQuery(bread, "купить молоко")).toBe(false);
  });

  it("пустой запрос подходит всем", () => {
    expect(matchesQuery(bread, "   ")).toBe(true);
  });

  it("ищет и в тегах — урок 13.6", () => {
    expect(matchesQuery(bread, "дом")).toBe(true);
  });

  // Регрессия, урок 13.4: «Ищу „черный“ — заметка „Чёрный хлеб“ не находится». Тест остаётся навсегда
  it("ё и е — одна буква", () => {
    expect(matchesQuery(bread, "черный")).toBe(true);
    expect(matchesQuery(note({ title: "Елка" }), "ёлка")).toBe(true);
  });
});

describe("filterNotes — урок 13.6", () => {
  const notes = [
    note({ id: 1, title: "Купить хлеб", tags: ["дом"] }),
    note({ id: 2, title: "Отчёт", tags: ["работа"] }),
    note({ id: 3, title: "Хлеб на работу", tags: ["работа", "дом"] }),
  ];
  const ids = (list: Note[]) => list.map((n) => n.id);

  it("без запроса и тега — все", () => {
    expect(ids(filterNotes(notes, { q: "", tag: "" }))).toEqual([1, 2, 3]);
  });

  it("по тегу — только с этим тегом", () => {
    expect(ids(filterNotes(notes, { q: "", tag: "работа" }))).toEqual([2, 3]);
  });

  it("запрос и тег вместе", () => {
    expect(ids(filterNotes(notes, { q: "хлеб", tag: "работа" }))).toEqual([3]);
  });
});

describe("firstParam", () => {
  it.each([
    [undefined, ""],
    ["  хлеб ", "хлеб"],
    [["a", "b"], "a"],
  ])("%j → %j", (value, expected) => {
    expect(firstParam(value)).toBe(expected);
  });
});

describe("countTags", () => {
  it("частые первыми, при равенстве — по алфавиту", () => {
    const notes = [
      note({ tags: ["работа", "дом"] }),
      note({ tags: ["дом"] }),
      note({ tags: ["учёба"] }),
    ];
    expect(countTags(notes)).toEqual([
      { tag: "дом", count: 2 },
      { tag: "работа", count: 1 },
      { tag: "учёба", count: 1 },
    ]);
  });
});

describe("searchHref", () => {
  it.each([
    [{}, "/"],
    [{ q: "", tag: "" }, "/"],
    [{ q: "хлеб" }, "/?q=%D1%85%D0%BB%D0%B5%D0%B1"],
    [{ q: "a b", tag: "дом" }, "/?q=a+b&tag=%D0%B4%D0%BE%D0%BC"],
  ])("%j → %s", (filter, expected) => {
    expect(searchHref(filter)).toBe(expected);
  });

  it("другая страница — для экспорта", () => {
    expect(searchHref({ tag: "js" }, "/export")).toBe("/export?tag=js");
  });
});
