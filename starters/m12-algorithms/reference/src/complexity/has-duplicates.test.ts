import { describe, expect, it } from "vitest";
import { hasDuplicates } from "./has-duplicates.ts";
import { measure } from "./measure.ts";

describe("hasDuplicates", () => {
  it("находит повтор", () => {
    expect(hasDuplicates([3, 1, 4, 1, 5])).toBe(true);
    expect(hasDuplicates([10, 2, 10])).toBe(true);
  });

  it("без повторов — false", () => {
    expect(hasDuplicates([3, 1, 4, 5])).toBe(false);
    expect(hasDuplicates([10, 9, 2])).toBe(false);
  });

  it("пустой массив и один элемент — false", () => {
    expect(hasDuplicates([])).toBe(false);
    expect(hasDuplicates([7])).toBe(false);
  });

  it("не меняет исходный массив", () => {
    const items = [3, 1, 2];
    hasDuplicates(items);
    expect(items).toEqual([3, 1, 2]);
  });

  it("50 000 чисел без повторов — быстрее 100 мс", () => {
    const items = Array.from({ length: 50_000 }, (_, i) => 50_000 - i);
    const ms = measure(() => expect(hasDuplicates(items)).toBe(false));
    expect(ms).toBeLessThan(100);
  });
});
