// Оглавление и «Продолжить» — урок 10.Д
import { describe, expect, it } from "vitest";
import { continueTarget, getLessonInfo } from "./data.ts";
import { modules } from "./test/fixtures.ts";

it("getLessonInfo находит урок в любом модуле", () => {
  expect(getLessonInfo(modules, "4-d")?.num).toBe("4.Д");
  expect(getLessonInfo(modules, "9-9")).toBeUndefined();
  expect(getLessonInfo(modules, null)).toBeUndefined();
});

describe("continueTarget — плашка «Продолжить»", () => {
  it("ведёт на последний открытый урок", () => {
    expect(continueTarget(modules, "4-3")).toEqual({ lesson: modules[1].lessons[0], resume: true });
  });

  it("ничего не открывали — «Начать» с первого урока", () => {
    expect(continueTarget(modules, null)).toEqual({ lesson: modules[0].lessons[0], resume: false });
  });

  it("последнего урока больше нет в оглавлении — тоже «Начать», а не «Продолжить»", () => {
    expect(continueTarget(modules, "3-9")?.resume).toBe(false);
  });

  it("уроков нет совсем — плашки нет", () => {
    expect(continueTarget([], null)).toBeNull();
  });
});
