// Отметки и подсчёт прогресса — чистые функции, урок 10.Д
import { describe, expect, it } from "vitest";
import {
  checksChanges,
  getChecks,
  isDone,
  percent,
  readLocalProgress,
  rollbackLocal,
  summarize,
} from "./progress.ts";
import { modules } from "./test/fixtures.ts";

describe("checksChanges — что отправить на сервер после щелчка", () => {
  it("урок пройден, когда отмечены все галочки", () => {
    expect(checksChanges("4-3", [true, true])).toEqual({
      "fsn:4-3.html": [true, true],
      "fsn:done:4-3.html": true,
    });
  });

  it("одна пустая галочка — урок не пройден", () => {
    expect(checksChanges("4-3", [true, false])["fsn:done:4-3.html"]).toBe(false);
  });

  it("урок без галочек не считается пройденным", () => {
    expect(checksChanges("4-3", [])["fsn:done:4-3.html"]).toBe(false);
  });
});

it("getChecks и isDone читают снимок отметок", () => {
  const progress = { "fsn:4-3.html": [true, false], "fsn:done:1-1.html": true };
  expect(getChecks(progress, "4-3")).toEqual([true, false]);
  expect(getChecks(progress, "1-2")).toEqual([]);
  expect(isDone(progress, "1-1")).toBe(true);
  expect(isDone(progress, "4-3")).toBe(false);
});

describe("percent", () => {
  it.each([
    [1, 3, 33],
    [2, 3, 67],
    [3, 3, 100],
    [0, 0, 0], // уроков нет — не NaN
  ])("%i из %i → %i%", (done, total, result) => {
    expect(percent(done, total)).toBe(result);
  });
});

describe("summarize — сводка для главной", () => {
  it("считает основной путь отдельно от необязательных уроков", () => {
    const progress = { "fsn:done:1-1.html": true, "fsn:done:4-d.html": true };
    expect(summarize(modules, progress)).toEqual({
      done: 1,
      total: 3,
      percent: 33,
      extraDone: 1,
      extraTotal: 1,
    });
  });

  it("ничего не пройдено — ноль процентов", () => {
    expect(summarize(modules, {}).percent).toBe(0);
  });
});

describe("зеркало отметок в localStorage", () => {
  it("readLocalProgress пропускает мусор", () => {
    localStorage.setItem("fsn:4-3.html", "[true,false]");
    localStorage.setItem("fsn:done:4-3.html", "не json");
    localStorage.setItem("my:last", "4-3"); // не отметка — не берём
    expect(readLocalProgress()).toEqual({ "fsn:4-3.html": [true, false] });
  });

  it("rollbackLocal возвращает прежние значения и убирает новые ключи", () => {
    localStorage.setItem("fsn:4-3.html", "[true,true]");
    localStorage.setItem("fsn:done:4-3.html", "true");
    const changes = checksChanges("4-3", [true, true]);

    rollbackLocal(changes, { "fsn:4-3.html": [true, false] });

    expect(localStorage.getItem("fsn:4-3.html")).toBe("[true,false]");
    expect(localStorage.getItem("fsn:done:4-3.html")).toBeNull();
  });
});
