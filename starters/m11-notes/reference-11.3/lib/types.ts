// Типы заметки — урок 11.1. Общие для сервера и браузера
export type Note = {
  id: number;
  title: string;
  body: string;
  createdAt: string; // дата и время в формате ISO: 2026-12-03T14:14:00.000Z
  updatedAt: string;
};

// Что вводит человек в форме — урок 11.3
export type NoteInput = Pick<Note, "title" | "body">;
