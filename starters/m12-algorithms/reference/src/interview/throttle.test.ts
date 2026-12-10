import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { throttle } from "./throttle.ts";

describe("throttle", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("первый вызов — сразу", () => {
    const fn = vi.fn();
    const onScroll = throttle(fn, 100);
    onScroll(1);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(1);
  });

  it("вызовы внутри интервала пропускаются", () => {
    const fn = vi.fn();
    const onScroll = throttle(fn, 100);
    onScroll(1);
    vi.advanceTimersByTime(50);
    onScroll(2);
    vi.advanceTimersByTime(49);
    onScroll(3);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("после интервала — снова сразу", () => {
    const fn = vi.fn();
    const onScroll = throttle(fn, 100);
    onScroll(1);
    vi.advanceTimersByTime(100);
    onScroll(2);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith(2);
  });

  it("поток вызовов каждые 10 мс в течение секунды — 10 запусков", () => {
    const fn = vi.fn();
    const onScroll = throttle(fn, 100);
    for (let t = 0; t < 1000; t += 10) {
      onScroll(t);
      vi.advanceTimersByTime(10);
    }
    expect(fn).toHaveBeenCalledTimes(10);
  });
});
