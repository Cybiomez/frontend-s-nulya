import { describe, expect, it } from "vitest";
import { isAnagram } from "./is-anagram.ts";

describe("isAnagram", () => {
  it("анаграммы — true", () => {
    expect(isAnagram("Апельсин", "спаниель")).toBe(true);
    expect(isAnagram("кот", "ток")).toBe(true);
    expect(isAnagram("А роза упала", "лапу Азора а")).toBe(true);
  });

  it("разные буквы — false", () => {
    expect(isAnagram("кот", "кит")).toBe(false);
  });

  it("одинаковые буквы, но разное их число — false", () => {
    expect(isAnagram("аааб", "аббб")).toBe(false);
    expect(isAnagram("аа", "а")).toBe(false);
  });
});
