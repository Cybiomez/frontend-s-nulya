// Правила для заметки — урок 11.5, теги — урок 13.6. Общие для сервера и тестов: проверка идёт на сервере
import { z } from "zod";
import { parseTags, TAG_LENGTH_MAX, TAG_PATTERN, TAGS_MAX } from "./tags";
import type { NoteInput } from "./types";

// z.object описывает, какой должна быть заметка; safeParse проверяет и не бросает исключений
export const noteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Введите заголовок")
    .max(100, "Заголовок — не больше 100 символов"),
  body: z.string().trim().max(5000, "Текст — не больше 5000 символов"),
  // Строка из поля → массив тегов (transform), затем проверка массива (pipe)
  tags: z
    .string()
    .transform(parseTags)
    .pipe(
      z
        .array(
          z
            .string()
            .max(TAG_LENGTH_MAX, `Тег — не длиннее ${TAG_LENGTH_MAX} символов`)
            .regex(TAG_PATTERN, "В теге — только буквы, цифры, - и _"),
        )
        .max(TAGS_MAX, `Не больше ${TAGS_MAX} тегов`),
    ),
});

// Что лежит в полях формы: теги — одной строкой, как их ввёл человек
export type FormValues = { title: string; body: string; tags: string };

// Что форма получает обратно от сервера: ошибки по полям и введённые значения
export type FormState = {
  errors?: Partial<Record<keyof FormValues, string>>;
  values?: FormValues;
};

// Разобрать FormData из формы: либо готовые данные, либо ошибки по полям
export function parseNote(formData: FormData) {
  const raw: FormValues = {
    title: String(formData.get("title") ?? ""),
    body: String(formData.get("body") ?? ""),
    tags: String(formData.get("tags") ?? ""),
  };
  const result = noteSchema.safeParse(raw);
  if (result.success) return { data: result.data satisfies NoteInput } as const;

  const errors: FormState["errors"] = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof FormValues; // у ошибки тега путь ["tags", 0] — берём первое
    errors[field] ??= issue.message; // по одной ошибке на поле — первой
  }
  return { errors, values: raw } as const;
}
