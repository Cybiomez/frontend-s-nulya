// Типы заметки — урок 11.1, теги — урок 13.6. Общие для сервера и браузера
export type Note = {
  id: number;
  title: string;
  body: string;
  tags: string[]; // уже очищенные: ["работа", "дом"] — урок 13.4
  createdAt: string; // дата и время в формате ISO: 2026-12-03T14:14:00.000Z
  updatedAt: string;
};

// Что вводит человек в форме — урок 11.3, теги — урок 13.6
export type NoteInput = Pick<Note, "title" | "body" | "tags">;
