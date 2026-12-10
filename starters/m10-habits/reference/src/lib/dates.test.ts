// Тесты модуля дат — урок 10.1
import { afterEach, describe, expect, it, vi } from "vitest";
import { addDays, daysWord, lastDays, todayKey, weekDays } from "./dates.ts";

describe("addDays", () => {
  it("сдвигает через границу года", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });
});

describe("weekDays", () => {
  it("возвращает неделю с понедельника по воскресенье", () => {
    const week = weekDays("2026-12-03"); // четверг
    expect(week).toHaveLength(7);
    expect(week[0]).toBe("2026-11-30");
    expect(week[6]).toBe("2026-12-06");
  });
});

it("lastDays — последние дни по порядку, от старых к новым", () => {
  expect(lastDays("2026-12-03", 3)).toEqual(["2026-12-01", "2026-12-02", "2026-12-03"]);
});

it.each([
  [1, "1 день"],
  [3, "3 дня"],
  [5, "5 дней"],
  [11, "11 дней"],
  [21, "21 день"],
])("daysWord(%i) → «%s»", (count, text) => {
  expect(daysWord(count)).toBe(text);
});

describe("todayKey", () => {
  afterEach(() => {
    vi.useRealTimers(); // вернуть настоящие часы, чтобы подделка не задела другие тесты
  });

  it("берёт местную дату, а не гринвичскую", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 3, 0, 30)); // 3 декабря, 00:30 по местному времени
    expect(todayKey()).toBe("2026-12-03");
  });
});
