import { describe, expect, it } from "vitest";
import { measure } from "./measure.ts";
import { missingNumber } from "./missing-number.ts";

describe("missingNumber", () => {
  it("находит пропуск в середине", () => {
    expect(missingNumber([3, 1, 4])).toBe(2);
    expect(missingNumber([5, 2, 1, 3])).toBe(4);
  });

  it("пропущено первое или последнее число", () => {
    expect(missingNumber([2, 3])).toBe(1);
    expect(missingNumber([1, 2])).toBe(3);
  });

  it("пустой массив — не хватает единицы", () => {
    expect(missingNumber([])).toBe(1);
  });

  it("50 000 чисел — быстрее 100 мс", () => {
    // числа от 50 001 до 1 по убыванию, без 25 000
    const nums = Array.from({ length: 50_001 }, (_, i) => 50_001 - i).filter((x) => x !== 25_000);
    const ms = measure(() => expect(missingNumber(nums)).toBe(25_000));
    expect(ms).toBeLessThan(100);
  });
});
