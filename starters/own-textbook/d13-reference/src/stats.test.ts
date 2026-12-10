// Тесты статистики — до кода, урок 13.Д. Дни — строками: «сегодня» передаётся параметром,
// поэтому ненастоящие часы (урок 10.1) не нужны
import { describe, expect, it } from "vitest";
import { buildStats, isDoneLog, readDoneLog, recordDone, streak, updateDoneLog } from "./stats.ts";
import { modules } from "./test/fixtures.ts";

const TODAY = "2026-12-03";

describe("updateDoneLog", () => {
  it("урок пройден — запоминает сегодняшний день", () => {
    expect(updateDoneLog({}, { "fsn:4-3.html": [true], "fsn:done:4-3.html": true }, TODAY)).toEqual(
      { "4-3": TODAY },
    );
  });

  it("второй раз — первый день остаётся", () => {
    const log = { "4-3": "2026-12-01" };
    expect(updateDoneLog(log, { "fsn:done:4-3.html": true }, TODAY)).toEqual(log);
  });

  it("галочку сняли — урок из дневника убирается", () => {
    expect(updateDoneLog({ "4-3": TODAY }, { "fsn:done:4-3.html": false }, TODAY)).toEqual({});
  });

  it("не меняет исходный дневник", () => {
    const log = {};
    updateDoneLog(log, { "fsn:done:4-3.html": true }, TODAY);
    expect(log).toEqual({});
  });
});

describe("streak", () => {
  it.each([
    ["ничего не проходили", [], 0, 0],
    ["только сегодня", [TODAY], 1, 1],
    ["вчера и сегодня", ["2026-12-02", TODAY], 2, 2],
    ["сегодня ещё нет, вчера и позавчера — серия жива", ["2026-12-01", "2026-12-02"], 2, 2],
    ["позавчера — серия прервалась", ["2026-12-01"], 0, 1],
    ["через месяц: 30 ноября и 1 декабря подряд", ["2026-11-30", "2026-12-01"], 0, 2],
    ["лучшая — старая", ["2026-11-20", "2026-11-21", "2026-11-22", TODAY], 1, 3],
    ["несколько уроков в один день — один день", [TODAY, TODAY, TODAY], 1, 1],
  ])("%s", (_name, days, current, best) => {
    expect(streak(days, TODAY)).toEqual({ current, best });
  });
});

describe("buildStats", () => {
  const progress = {
    "fsn:done:1-1.html": true,
    "fsn:done:1-2.html": true,
    "fsn:done:4-3.html": true,
  };
  const log = { "1-2": "2026-12-02", "4-3": TODAY, "4-d": TODAY }; // 4-d в отметках сервера не пройден

  it("считает пройденное по серверу, дни — по дневнику", () => {
    const stats = buildStats(modules, progress, log, TODAY);
    expect(stats).toMatchObject({ done: 3, dated: 2, today: 1, current: 2, best: 2 });
  });

  it("последние 14 дней, сегодня — последним", () => {
    const { days } = buildStats(modules, progress, log, TODAY);
    expect(days).toHaveLength(14);
    expect(days.at(0)).toEqual({ day: "2026-11-20", count: 0 });
    expect(days.slice(-2)).toEqual([
      { day: "2026-12-02", count: 1 },
      { day: TODAY, count: 1 },
    ]);
  });
});

describe("дневник в localStorage", () => {
  it("recordDone пишет, readDoneLog читает", () => {
    recordDone({ "fsn:done:4-3.html": true }, TODAY);
    expect(readDoneLog()).toEqual({ "4-3": TODAY });
  });

  it("мусор в хранилище — пустой дневник", () => {
    localStorage.setItem("my:done-log", '{"4-3": "вчера"}');
    expect(readDoneLog()).toEqual({});
    expect(isDoneLog(["2026-12-03"])).toBe(false);
  });
});
