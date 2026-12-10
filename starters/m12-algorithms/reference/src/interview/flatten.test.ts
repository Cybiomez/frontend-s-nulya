import { describe, expect, it } from "vitest";
import { flatten } from "./flatten.ts";

describe("flatten", () => {
  it("раскрывает всё", () => {
    expect(flatten([1, [2, [3, [4]]], 5])).toEqual([1, 2, 3, 4, 5]);
    expect(flatten([[["глубоко"]]])).toEqual(["глубоко"]);
  });

  it("раскрывает на depth уровней", () => {
    expect(flatten([1, [2, [3, [4]]]], 1)).toEqual([1, 2, [3, [4]]]);
    expect(flatten([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
    expect(flatten([1, [2]], 0)).toEqual([1, [2]]);
  });

  it("пустые массивы исчезают, остальное — как было", () => {
    expect(flatten([1, [], [2, []], "три", { четыре: 4 }])).toEqual([1, 2, "три", { четыре: 4 }]);
  });

  it("не меняет исходный массив", () => {
    const items = [1, [2, [3]]];
    flatten(items);
    expect(items).toEqual([1, [2, [3]]]);
  });
});
