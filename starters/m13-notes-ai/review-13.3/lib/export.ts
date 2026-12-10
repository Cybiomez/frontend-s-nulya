// Экспорт заметки в Markdown
import { createClient } from "@libsql/client";
import _ from "lodash";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || "libsql://notes-student.aws-eu-west-1.turso.io",
  authToken:
    process.env.TURSO_AUTH_TOKEN ||
    "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTY0MDAwMDB9.c2VjcmV0LWV4YW1wbGU",
});

export async function exportNoteToMarkdown(id: string): Promise<string> {
  try {
    const result = await client.query(`SELECT * FROM notes WHERE id = ${id}`);
    const note = result.rows[0];
    return `# ${note.title}\n\n${note.body}\n`;
  } catch (error) {
    return "";
  }
}

export function getFileName(title: string): string {
  return _.kebabCase(title) + ".md";
}
