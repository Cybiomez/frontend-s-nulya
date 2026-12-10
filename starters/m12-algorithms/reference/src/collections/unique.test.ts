import { describe, expect, it } from "vitest";
import { unique } from "./unique.ts";

describe("unique", () => {
  it("убирает повторы и сохраняет порядок", () => {
    expect(unique(["js", "css", "js", "html", "css"])).toEqual(["js", "css", "html"]);
    expect(unique([3, 1, 3, 3, 2, 1])).toEqual([3, 1, 2]);
  });

  it("число 1 и строка «1» — разные значения", () => {
    expect(unique([1, "1", 1])).toEqual([1, "1"]);
  });

  it("пустой массив — пустой массив", () => {
    expect(unique([])).toEqual([]);
  });

  it("не меняет исходный массив", () => {
    const items = [1, 1, 2];
    unique(items);
    expect(items).toEqual([1, 1, 2]);
  });
});
