import { describe, expect, it } from "vitest";
import { measure } from "../complexity/measure.ts";
import { intersection } from "./intersection.ts";

describe("intersection", () => {
  it("общие элементы — в порядке первого списка", () => {
    expect(intersection([1, 2, 3, 4], [4, 2, 6])).toEqual([2, 4]);
    expect(intersection(["html", "css", "js"], ["js", "html"])).toEqual(["html", "js"]);
  });

  it("нет общих — пустой массив", () => {
    expect(intersection([1, 2], [3, 4])).toEqual([]);
    expect(intersection([], [1])).toEqual([]);
  });

  it("два списка по 50 000 — быстрее 100 мс", () => {
    const a = Array.from({ length: 50_000 }, (_, i) => i);
    const b = Array.from({ length: 50_000 }, (_, i) => i + 25_000);
    let result: number[] = [];
    const ms = measure(() => {
      result = intersection(a, b);
    });
    expect(result).toHaveLength(25_000);
    expect(ms).toBeLessThan(100);
  });
});
