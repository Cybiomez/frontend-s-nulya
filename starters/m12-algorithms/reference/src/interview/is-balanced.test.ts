import { describe, expect, it } from "vitest";
import { isBalanced } from "./is-balanced.ts";

describe("isBalanced", () => {
  it("правильные скобки — true", () => {
    expect(isBalanced("()")).toBe(true);
    expect(isBalanced("([]{})")).toBe(true);
    expect(isBalanced("function f(a) { return [a, (a + 1)]; }")).toBe(true);
  });

  it("строка без скобок — true", () => {
    expect(isBalanced("")).toBe(true);
    expect(isBalanced("просто текст")).toBe(true);
  });

  it("скобка закрыта не той — false", () => {
    expect(isBalanced("(]")).toBe(false);
    expect(isBalanced("([)]")).toBe(false);
  });

  it("лишняя или незакрытая скобка — false", () => {
    expect(isBalanced("(()")).toBe(false);
    expect(isBalanced("())")).toBe(false);
    expect(isBalanced(")(")).toBe(false);
  });
});
