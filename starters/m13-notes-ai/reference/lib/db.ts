// Подключение к базе — урок 11.3. Код только для сервера: в браузер этот файл не попадёт
import "server-only";
import { createClient, type Client } from "@libsql/client";

// Адрес базы из переменных окружения сервера — без NEXT_PUBLIC_, урок 11.3.
// Локально — файл notes.db рядом с package.json, на Vercel — база Turso, урок 11.4
const url = process.env.TURSO_DATABASE_URL ?? "file:notes.db";

if (process.env.VERCEL && url.startsWith("file:")) {
  // На Vercel файлы не сохраняются между запусками функций — нужна настоящая база
  throw new Error("На Vercel нужна база Turso: задайте TURSO_DATABASE_URL и TURSO_AUTH_TOKEN");
}

export const db: Client = createClient({
  url,
  authToken: process.env.TURSO_AUTH_TOKEN, // для файла не нужен, для Turso обязателен
});

// Таблица создаётся при первом обращении, если её ещё нет — урок 11.3. Модуль 13 добавил столбец tags
let ready: Promise<void> | undefined;

export function ensureSchema() {
  ready ??= migrate();
  return ready;
}

async function migrate() {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS notes (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT NOT NULL,
      body       TEXT NOT NULL DEFAULT '',
      tags       TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
  // Урок 13.6. В базе из модуля 11 таблица уже есть, и CREATE TABLE IF NOT EXISTS её не тронет:
  // столбца tags там нет. Проверяем, какие столбцы есть, и добавляем недостающий
  const columns = await db.execute("SELECT name FROM pragma_table_info('notes')");
  if (!columns.rows.some((row) => row.name === "tags")) {
    await db.execute("ALTER TABLE notes ADD COLUMN tags TEXT NOT NULL DEFAULT ''");
  }
}
