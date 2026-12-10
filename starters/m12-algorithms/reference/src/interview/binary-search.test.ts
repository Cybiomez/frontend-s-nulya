import { describe, expect, it } from "vitest";
import { binarySearch } from "./binary-search.ts";

// Массив-шпион: считает, сколько раз решение прочитало элемент по индексу
function spy(items: number[]) {
  const counter = { reads: 0 };
  const proxy = new Proxy(items, {
    get(target, key, receiver) {
      if (typeof key === "string" && /^\d+$/.test(key)) counter.reads++;
      return Reflect.get(target, key, receiver);
    },
  });
  return { proxy, counter };
}

describe("binarySearch", () => {
  const sorted = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

  it("находит элемент в начале, середине и конце", () => {
    expect(binarySearch(sorted, 2)).toBe(0);
    expect(binarySearch(sorted, 16)).toBe(4);
    expect(binarySearch(sorted, 91)).toBe(9);
  });

  it("нет элемента — -1", () => {
    expect(binarySearch(sorted, 1)).toBe(-1);
    expect(binarySearch(sorted, 50)).toBe(-1);
    expect(binarySearch(sorted, 100)).toBe(-1);
    expect(binarySearch([], 5)).toBe(-1);
  });

  it("в миллионе чисел смотрит не больше 21 элемента", () => {
    const { proxy, counter } = spy(Array.from({ length: 1_000_000 }, (_, i) => i * 3));
    expect(binarySearch(proxy, 2_999_997)).toBe(999_999);
    expect(counter.reads).toBeLessThanOrEqual(21);

    counter.reads = 0;
    expect(binarySearch(proxy, 1_000)).toBe(-1); // 1000 не делится на 3
    expect(counter.reads).toBeLessThanOrEqual(21);
  });
});
