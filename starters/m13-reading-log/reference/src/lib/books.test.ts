// Тесты расчётов — урок 13.5. Написаны до просьбы к ИИ, как в уроке 13.4
import { describe, expect, it } from "vitest";
import type { Book } from "../types";
import {
  checkPage,
  currentPage,
  finishForecast,
  isBooks,
  isFinished,
  logPage,
  pagesPerDay,
  percent,
  readToday,
} from "./books";

const book: Book = {
  id: "1",
  title: "Мастер и Маргарита",
  author: "М. Булгаков",
  pages: 400,
  addedAt: "2026-12-01",
  entries: [],
};

describe("currentPage, percent, isFinished", () => {
  it("новая книга — страница 0, 0%", () => {
    expect(currentPage(book)).toBe(0);
    expect(percent(book)).toBe(0);
    expect(isFinished(book)).toBe(false);
  });

  it("последняя запись — текущая страница", () => {
    const read = logPage(logPage(book, 50, "2026-12-01"), 100, "2026-12-02");
    expect(currentPage(read)).toBe(100);
    expect(percent(read)).toBe(25);
  });

  it("последняя страница — прочитана", () => {
    expect(isFinished(logPage(book, 400, "2026-12-03"))).toBe(true);
  });
});

describe("checkPage", () => {
  it.each([
    [1, null],
    [400, null],
    [0, "Страница — от 1 до 400"],
    [401, "Страница — от 1 до 400"],
    [12.5, "Введите номер страницы целым числом"],
    [NaN, "Введите номер страницы целым числом"],
  ])("%s → %s", (page, expected) => {
    expect(checkPage(book, page)).toBe(expected);
  });
});

describe("logPage", () => {
  it("за один день — одна запись: вторая заменяет первую", () => {
    const read = logPage(logPage(book, 30, "2026-12-01"), 45, "2026-12-01");
    expect(read.entries).toEqual([{ day: "2026-12-01", page: 45 }]);
  });

  it("записи по порядку дней, даже если вписали задним числом", () => {
    const read = logPage(logPage(book, 80, "2026-12-03"), 40, "2026-12-02");
    expect(read.entries.map((entry) => entry.day)).toEqual(["2026-12-02", "2026-12-03"]);
  });

  it("не меняет исходную книгу", () => {
    logPage(book, 10, "2026-12-01");
    expect(book.entries).toEqual([]);
  });
});

describe("pagesPerDay и finishForecast", () => {
  // Добавили 1 декабря, к 3-му — 120 страниц: три дня, 40 страниц в день
  const read = logPage(book, 120, "2026-12-03");

  it("скорость — со дня добавления, включая сегодня", () => {
    expect(pagesPerDay(read, "2026-12-03")).toBe(40);
  });

  it("прогноз: осталось 280 страниц по 40 — через 7 дней", () => {
    expect(finishForecast(read, "2026-12-03")).toBe("2026-12-10");
  });

  it("не начинали или дочитали — прогноза нет", () => {
    expect(finishForecast(book, "2026-12-03")).toBeNull();
    expect(finishForecast(logPage(book, 400, "2026-12-03"), "2026-12-03")).toBeNull();
  });
});

describe("readToday", () => {
  it("сегодняшняя запись минус вчерашняя, по всем книгам", () => {
    const first = logPage(logPage(book, 50, "2026-12-02"), 80, "2026-12-03");
    const second = logPage({ ...book, id: "2" }, 20, "2026-12-03");
    expect(readToday([first, second], "2026-12-03")).toBe(30 + 20);
  });

  it("сегодня не читали — 0", () => {
    expect(readToday([logPage(book, 50, "2026-12-02")], "2026-12-03")).toBe(0);
  });
});

describe("isBooks", () => {
  it("пропускает правильный список и отсекает мусор", () => {
    expect(isBooks([book])).toBe(true);
    expect(isBooks([])).toBe(true);
    expect(isBooks("книги")).toBe(false);
    expect(isBooks([{ ...book, pages: "400" }])).toBe(false);
    expect(isBooks([null])).toBe(false);
  });
});
