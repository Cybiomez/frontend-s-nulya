import { describe, expect, it } from "vitest";
import { groupBy } from "./group-by.ts";

type Task = { title: string; done: boolean };

describe("groupBy", () => {
  it("группирует по длине слова — ключи остаются числами", () => {
    const groups = groupBy(["кот", "слон", "ёж", "кит"], (word) => word.length);
    expect(groups).toEqual(
      new Map([
        [3, ["кот", "кит"]],
        [4, ["слон"]],
        [2, ["ёж"]],
      ]),
    );
    expect(groups.get(3)).toEqual(["кот", "кит"]);
  });

  it("группирует объекты по полю", () => {
    const tasks: Task[] = [
      { title: "HTML", done: true },
      { title: "CSS", done: false },
      { title: "JS", done: true },
    ];
    const groups = groupBy(tasks, (task) => task.done);
    expect(groups.get(true)?.map((t) => t.title)).toEqual(["HTML", "JS"]);
    expect(groups.get(false)?.map((t) => t.title)).toEqual(["CSS"]);
  });

  it("пустой массив — пустой Map", () => {
    expect(groupBy([], (x) => x).size).toBe(0);
  });
});
