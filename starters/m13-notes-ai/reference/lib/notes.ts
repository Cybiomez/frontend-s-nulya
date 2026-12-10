// Все запросы к таблице заметок — в одном файле, урок 11.3.
// Страницы и Server Actions не пишут SQL сами, а зовут эти функции
import "server-only";
import { db, ensureSchema } from "./db";
import type { Note, NoteInput } from "./types";

type Row = Record<string, unknown>;

function toNote(row: Row): Note {
  return {
    id: Number(row.id),
    title: String(row.title),
    body: String(row.body),
    tags: String(row.tags).split(" ").filter(Boolean), // в базе — через пробел: «работа дом», урок 13.6
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function listNotes(): Promise<Note[]> {
  await ensureSchema();
  const result = await db.execute("SELECT * FROM notes ORDER BY updated_at DESC, id DESC");
  return result.rows.map(toNote);
}

export async function getNote(id: number): Promise<Note | null> {
  await ensureSchema();
  // ? — место для значения. Значения идут отдельно от текста запроса: так их нельзя подменить SQL-кодом
  const result = await db.execute({ sql: "SELECT * FROM notes WHERE id = ?", args: [id] });
  return result.rows[0] ? toNote(result.rows[0]) : null;
}

export async function createNote(input: NoteInput): Promise<number> {
  await ensureSchema();
  const now = new Date().toISOString();
  const result = await db.execute({
    sql: "INSERT INTO notes (title, body, tags, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
    args: [input.title, input.body, input.tags.join(" "), now, now],
  });
  return Number(result.lastInsertRowid);
}

export async function updateNote(id: number, input: NoteInput): Promise<boolean> {
  await ensureSchema();
  const result = await db.execute({
    sql: "UPDATE notes SET title = ?, body = ?, tags = ?, updated_at = ? WHERE id = ?",
    args: [input.title, input.body, input.tags.join(" "), new Date().toISOString(), id],
  });
  return result.rowsAffected > 0;
}

export async function deleteNote(id: number): Promise<void> {
  await ensureSchema();
  await db.execute({ sql: "DELETE FROM notes WHERE id = ?", args: [id] });
}
