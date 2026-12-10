// Миграция базы — урок 13.6. Своя база в памяти: каждый файл тестов Vitest запускает модули заново
import { expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));

import { db, ensureSchema } from "./db";

it("добавляет столбец tags в таблицу из модуля 11 и не трогает старые заметки", async () => {
  // Таблица — как её создал урок 11.3, без tags. Так выглядит база на Vercel до модуля 13
  await db.execute(`
    CREATE TABLE notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    )
  `);
  await db.execute(
    "INSERT INTO notes (title, body, created_at, updated_at) VALUES ('Старая', 'текст', 'x', 'x')",
  );

  await ensureSchema();
  await ensureSchema(); // второй вызов ничего не ломает: столбец уже есть

  const result = await db.execute("SELECT title, tags FROM notes");
  expect(result.rows).toEqual([expect.objectContaining({ title: "Старая", tags: "" })]);
});
