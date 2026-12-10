import { describe, expect, it } from "vitest";
import { catalog, makeChain } from "./catalog.ts";
import { countCategories, countCategoriesIterative, findPath, maxDepth } from "./tree.ts";

const leaf = { title: "Одна", children: [] };

describe("countCategories", () => {
  it("каталог — 11 категорий", () => {
    expect(countCategories(catalog)).toBe(11);
  });

  it("категория без детей — 1", () => {
    expect(countCategories(leaf)).toBe(1);
  });
});

describe("maxDepth", () => {
  it("каталог — глубина 4", () => {
    expect(maxDepth(catalog)).toBe(4);
  });

  it("категория без детей — 1, цепочка из 50 — 50", () => {
    expect(maxDepth(leaf)).toBe(1);
    expect(maxDepth(makeChain(50))).toBe(50);
  });
});

describe("findPath", () => {
  it("путь до вложенной категории", () => {
    expect(findPath(catalog, "Ноутбуки")).toEqual(["Каталог", "Электроника", "Ноутбуки"]);
    expect(findPath(catalog, "JavaScript")).toEqual([
      "Каталог",
      "Книги",
      "Программирование",
      "JavaScript",
    ]);
  });

  it("путь до корня — один элемент", () => {
    expect(findPath(catalog, "Каталог")).toEqual(["Каталог"]);
  });

  it("нет такой категории — null", () => {
    expect(findPath(catalog, "Одежда")).toBeNull();
  });
});

describe("countCategoriesIterative", () => {
  it("каталог — 11 категорий", () => {
    expect(countCategoriesIterative(catalog)).toBe(11);
  });

  it("цепочка глубиной 100 000 — без переполнения стека", () => {
    expect(countCategoriesIterative(makeChain(100_000))).toBe(100_000);
  });
});
