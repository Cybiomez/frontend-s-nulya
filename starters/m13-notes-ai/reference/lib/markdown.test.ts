import { describe, expect, it } from "vitest";
import { contentDisposition, fileName, notesToMarkdown, noteToMarkdown } from "./markdown";
import type { Note } from "./types";

const note: Note = {
  id: 7,
  title: "Купить хлеб",
  body: "Чёрный, половинку",
  tags: ["дом", "магазин"],
  createdAt: "2026-12-03T14:14:00.000Z",
  updatedAt: "2026-12-03T15:00:00.000Z",
};

describe("noteToMarkdown", () => {
  it("шапка, заголовок и текст", () => {
    expect(noteToMarkdown(note)).toBe(
      [
        "---",
        'title: "Купить хлеб"',
        'tags: ["дом", "магазин"]',
        "created: 2026-12-03T14:14:00.000Z",
        "updated: 2026-12-03T15:00:00.000Z",
        "---",
        "",
        "# Купить хлеб",
        "",
        "Чёрный, половинку",
        "",
      ].join("\n"),
    );
  });

  it("кавычки и двоеточие в заголовке не ломают шапку", () => {
    const md = noteToMarkdown({ ...note, title: 'План: «A» и "B"' });
    expect(md).toContain('title: "План: «A» и \\"B\\""');
  });

  it("переводы строк из формы (\\r\\n) — обычные \\n", () => {
    expect(noteToMarkdown({ ...note, body: "раз\r\nдва" })).toContain("раз\nдва\n");
  });

  it("без тегов и текста — пустой список и одна пустая строка в конце", () => {
    const md = noteToMarkdown({ ...note, tags: [], body: "" });
    expect(md).toContain("tags: []");
    expect(md.endsWith("# Купить хлеб\n")).toBe(true);
  });
});

describe("notesToMarkdown", () => {
  it("каждая заметка — раздел второго уровня с тегами и датой", () => {
    const md = notesToMarkdown(
      [note, { ...note, id: 8, title: "Пустая", tags: [], body: "" }],
      "Заметки",
    );
    expect(md).toMatch(/^# Заметки\n\n## Купить хлеб\n\n#дом #магазин · изменена 3 дек/);
    expect(md).toContain("## Пустая\n\nизменена");
  });
});

describe("fileName", () => {
  it.each([
    ["Купить хлеб", "Купить хлеб.md"],
    ["План: что? где?", "План что где.md"],
    ['a/b\\c "d" <e>|*', "a b c d e.md"],
    ["Конец с точкой...", "Конец с точкой.md"],
    ["???", "заметка.md"],
  ])("%j → %j", (title, expected) => {
    expect(fileName(title)).toBe(expected);
  });

  it("длинный заголовок обрезается до 80 символов", () => {
    expect(fileName("а".repeat(200))).toBe("а".repeat(80) + ".md");
  });
});

describe("contentDisposition", () => {
  it("русское имя — закодировано, в заголовке только латиница", () => {
    const header = contentDisposition("Купить хлеб.md");
    expect(header).toBe(
      "attachment; filename=\"notes.md\"; filename*=UTF-8''%D0%9A%D1%83%D0%BF%D0%B8%D1%82%D1%8C%20%D1%85%D0%BB%D0%B5%D0%B1.md",
    );
    // Именно эта проверка ловит ошибку из урока 13.3: Headers не принимает символы старше 255
    expect(() => new Headers({ "Content-Disposition": header })).not.toThrow();
  });
});
