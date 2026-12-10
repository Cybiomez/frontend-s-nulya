// Правила для заметки — урок 11.5. Общие для сервера и тестов: проверка идёт на сервере
import { z } from "zod";
import type { NoteInput } from "./types";

// z.object описывает, какой должна быть заметка; safeParse проверяет и не бросает исключений
export const noteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Введите заголовок")
    .max(100, "Заголовок — не больше 100 символов"),
  body: z.string().trim().max(5000, "Текст — не больше 5000 символов"),
});

// Что форма получает обратно от сервера: ошибки по полям и введённые значения
export type FormState = {
  errors?: Partial<Record<keyof NoteInput, string>>;
  values?: NoteInput;
};

// Разобрать FormData из формы: либо готовые данные, либо ошибки по полям
export function parseNote(formData: FormData) {
  const raw = {
    title: String(formData.get("title") ?? ""),
    body: String(formData.get("body") ?? ""),
  };
  const result = noteSchema.safeParse(raw);
  if (result.success) return { data: result.data satisfies NoteInput } as const;

  const errors: FormState["errors"] = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof NoteInput;
    errors[field] ??= issue.message; // по одной ошибке на поле — первой
  }
  return { errors, values: raw } as const;
}
