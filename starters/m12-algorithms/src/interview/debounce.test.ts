import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "./debounce.ts";

describe("debounce", () => {
  // Ненастоящие часы: время двигает тест, а не ждёт его — урок 10.1
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("серия вызовов — один запуск с последними аргументами", () => {
    const fn = vi.fn();
    const search = debounce(fn, 300);
    search("к");
    search("ко");
    search("кот");
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("кот");
  });

  it("каждый новый вызов откладывает запуск заново", () => {
    const fn = vi.fn();
    const search = debounce(fn, 300);
    search(1);
    vi.advanceTimersByTime(200);
    search(2);
    vi.advanceTimersByTime(200); // с первого вызова прошло 400 мс, с последнего — только 200
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(2);
  });

  it("две серии с паузой между ними — два запуска", () => {
    const fn = vi.fn();
    const search = debounce(fn, 300);
    search("а");
    vi.advanceTimersByTime(300);
    search("б");
    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith("б");
  });
});
