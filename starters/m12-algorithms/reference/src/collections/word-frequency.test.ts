import { describe, expect, it } from "vitest";
import { countWords, topWords } from "./word-frequency.ts";

describe("countWords", () => {
  it("считает слова без учёта регистра и знаков препинания", () => {
    const counts = countWords("Мама мыла раму, раму мыла мама.");
    expect(counts).toEqual(
      new Map([
        ["мама", 2],
        ["мыла", 2],
        ["раму", 2],
      ]),
    );
  });

  it("порядок ключей — порядок первого появления", () => {
    expect([...countWords("в лесу родилась ёлочка, в лесу она росла").keys()]).toEqual([
      "в",
      "лесу",
      "родилась",
      "ёлочка",
      "она",
      "росла",
    ]);
  });

  it("пустая строка и одни знаки — пустой Map", () => {
    expect(countWords("").size).toBe(0);
    expect(countWords(" ... !!! ").size).toBe(0);
  });

  it("слово constructor — обычное слово", () => {
    expect(countWords("constructor и снова constructor")).toEqual(
      new Map([
        ["constructor", 2],
        ["и", 1],
        ["снова", 1],
      ]),
    );
  });
});

describe("topWords", () => {
  it("самые частые — первыми", () => {
    expect(topWords("б а б в а б", 2)).toEqual(["б", "а"]);
  });

  it("при равной частоте — порядок первого появления", () => {
    expect(topWords("кот пёс кот пёс ёж", 3)).toEqual(["кот", "пёс", "ёж"]);
  });

  it("k больше числа слов — все слова", () => {
    expect(topWords("один два", 5)).toEqual(["один", "два"]);
  });
});
