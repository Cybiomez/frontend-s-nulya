// Экспорт в Markdown — урок 13.6. Чистые функции: файл собирается из заметок, без базы и Next.js
import { formatDate } from "./format";
import type { Note } from "./types";

// Переводы строк — \n. Поле textarea отправляет их как \r\n: так велит стандарт HTML на любой системе
function unixLines(text: string): string {
  return text.replace(/\r\n?/g, "\n");
}

// Одна заметка — файл с «шапкой» (front matter): её понимают Obsidian и генераторы сайтов.
// JSON.stringify берёт заголовок в кавычки и экранирует их: двоеточие или " в заголовке не ломают шапку
export function noteToMarkdown(note: Note): string {
  const lines = [
    "---",
    `title: ${JSON.stringify(note.title)}`,
    `tags: [${note.tags.map((tag) => JSON.stringify(tag)).join(", ")}]`,
    `created: ${note.createdAt}`,
    `updated: ${note.updatedAt}`,
    "---",
    "",
    `# ${note.title}`,
    "",
    unixLines(note.body),
  ];
  return lines.join("\n").trimEnd() + "\n";
}

// Много заметок — один файл: каждая заметка — раздел второго уровня
export function notesToMarkdown(notes: Note[], title: string): string {
  const parts = [`# ${title}`, ""];
  for (const note of notes) {
    parts.push(`## ${note.title}`, "");
    const tags = note.tags.map((tag) => `#${tag}`).join(" ");
    parts.push(`${tags ? `${tags} · ` : ""}изменена ${formatDate(note.updatedAt)}`, "");
    if (note.body) parts.push(unixLines(note.body), "");
  }
  return parts.join("\n").trimEnd() + "\n";
}

// Имя файла из заголовка. Без символов, запрещённых в Windows (: ? * " < > | \ /),
// без точки и пробела в конце — Windows их тоже не любит. Длина — до 80 символов
export function fileName(title: string, extension = "md"): string {
  const base = title
    .replace(/[:?*"<>|\\/]/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 80)
    .replace(/[. ]+$/, "")
    .trim();
  return `${base || "заметка"}.${extension}`;
}

// Заголовок ответа «скачать как файл». В заголовках HTTP — только латиница: русское имя
// передаётся закодированным во втором параметре filename*, а filename — запасной для старых программ
export function contentDisposition(name: string): string {
  return `attachment; filename="notes.md"; filename*=UTF-8''${encodeURIComponent(name)}`;
}
