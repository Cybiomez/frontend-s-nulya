import { describe, expect, it } from "vitest";
import { measure } from "../complexity/measure.ts";
import { twoSumSorted } from "./two-sum-sorted.ts";

// Ответов может быть несколько, поэтому проверяем не индексы, а что они правильные
function expectPair(nums: number[], target: number) {
  const pair = twoSumSorted(nums, target);
  expect(pair).not.toBeNull();
  const [i, j] = pair!;
  expect(i).toBeLessThan(j);
  expect(nums[i] + nums[j]).toBe(target);
}

describe("twoSumSorted", () => {
  it("находит пару", () => {
    expectPair([1, 3, 4, 6, 9], 10);
    expectPair([2, 7, 11, 15], 9);
    expectPair([-3, 0, 2, 5], -1);
  });

  it("один элемент дважды брать нельзя", () => {
    expect(twoSumSorted([1, 5, 8], 10)).toBeNull();
    expectPair([1, 5, 5, 8], 10);
  });

  it("нет пары — null", () => {
    expect(twoSumSorted([1, 2, 3], 100)).toBeNull();
    expect(twoSumSorted([], 1)).toBeNull();
  });

  it("50 000 чисел без ответа — быстрее 100 мс", () => {
    const nums = Array.from({ length: 50_000 }, (_, i) => i * 2); // только чётные
    const ms = measure(() => expect(twoSumSorted(nums, 99_999)).toBeNull()); // нечётную сумму не собрать
    expect(ms).toBeLessThan(100);
  });
});
