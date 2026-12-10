// Тест слоя данных на настоящей SQLite в памяти — TURSO_DATABASE_URL=":memory:" в vitest.config.mts
import { describe, expect, it, vi } from "vitest";
// server-only не пускает файл никуда, кроме сервера Next.js. Тест — тоже не браузер: заменяем пустышкой, урок 10.2
vi.mock("server-only", () => ({}));

import { createNote, deleteNote, getNote, listNotes, updateNote } from "./notes";

describe("заметки в базе", () => {
  it("создаёт, читает, меняет и удаляет", async () => {
    const id = await createNote({ title: "Первая", body: "текст" });
    expect(await getNote(id)).toMatchObject({ id, title: "Первая", body: "текст" });

    expect(await updateNote(id, { title: "Новая", body: "" })).toBe(true);
    expect(await getNote(id)).toMatchObject({ title: "Новая", body: "" });

    await deleteNote(id);
    expect(await getNote(id)).toBeNull();
  });

  it("список — свежие сверху", async () => {
    const first = await createNote({ title: "Старая", body: "" });
    const second = await createNote({ title: "Свежая", body: "" });
    const ids = (await listNotes()).map((note) => note.id);
    expect(ids.indexOf(second)).toBeLessThan(ids.indexOf(first));
  });

  it("правка несуществующей заметки возвращает false", async () => {
    expect(await updateNote(99999, { title: "x", body: "" })).toBe(false);
  });
});
