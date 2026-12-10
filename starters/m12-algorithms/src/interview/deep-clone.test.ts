import { describe, expect, it } from "vitest";
import { deepClone } from "./deep-clone.ts";

describe("deepClone", () => {
  it("примитивы — как есть", () => {
    expect(deepClone(42)).toBe(42);
    expect(deepClone("текст")).toBe("текст");
    expect(deepClone(null)).toBeNull();
    expect(deepClone(undefined)).toBeUndefined();
  });

  it("вложенные объекты и массивы — новые, но равные", () => {
    const user = { name: "user01", tags: ["js", "css"], address: { city: "Город" } };
    const copy = deepClone(user);
    expect(copy).toEqual(user);
    expect(copy).not.toBe(user);
    expect(copy.tags).not.toBe(user.tags);
    expect(copy.address).not.toBe(user.address);
    expect(Array.isArray(copy.tags)).toBe(true);
  });

  it("правка копии не задевает оригинал", () => {
    const user = { name: "user01", tags: ["js"], address: { city: "Город" } };
    const copy = deepClone(user);
    copy.tags.push("ts");
    copy.address.city = "Другой";
    expect(user.tags).toEqual(["js"]);
    expect(user.address.city).toBe("Город");
  });

  it("дата — новая дата с тем же временем", () => {
    const note = { created: new Date("2026-12-03T10:00:00Z") };
    const copy = deepClone(note);
    expect(copy.created).toBeInstanceOf(Date);
    expect(copy.created).not.toBe(note.created);
    expect(copy.created.getTime()).toBe(note.created.getTime());
  });

  it("усложнение: объект ссылается сам на себя", () => {
    type Node = { name: string; self?: Node };
    const node: Node = { name: "узел" };
    node.self = node;
    const copy = deepClone(node);
    expect(copy).not.toBe(node);
    expect(copy.self).toBe(copy);
  });
});
