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

// Таблица создаётся при первом обращении, если её ещё нет. Дальше — модуль 13: новые поля
let ready: Promise<unknown> | undefined;

export function ensureSchema() {
  ready ??= db.execute(`
    CREATE TABLE IF NOT EXISTS notes (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT NOT NULL,
      body       TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
  return ready;
}
