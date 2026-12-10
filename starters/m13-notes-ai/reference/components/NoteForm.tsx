// Форма заметки: создание и правка — уроки 11.3 и 11.5, поле тегов — урок 13.6.
// Клиентский компонент: у него есть состояние (счётчик символов) и ответ сервера с ошибками
"use client";

import { useActionState, useId, useState } from "react";
import type { FormState, FormValues } from "@/lib/note-schema";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  initial?: FormValues;
  submitLabel: string;
};

const TITLE_MAX = 100;

export function NoteForm({ action, initial, submitLabel }: Props) {
  // useActionState: вызывает Server Action, хранит его ответ и знает, идёт ли отправка
  const [state, formAction, pending] = useActionState(action, {});
  const values = state.values ?? initial ?? { title: "", body: "", tags: "" };
  const [titleLength, setTitleLength] = useState(values.title.length);
  const id = useId(); // уникальная приставка для id: таких форм на странице может быть несколько

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-title`} className="font-medium">
          Заголовок
        </label>
        <input
          id={`${id}-title`}
          name="title"
          defaultValue={values.title}
          onChange={(e) => setTitleLength(e.target.value.length)}
          aria-invalid={Boolean(state.errors?.title)}
          aria-describedby={`${id}-title-error`}
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <span
          className={titleLength > TITLE_MAX ? "text-sm text-red-600" : "text-sm text-zinc-500"}
        >
          {titleLength} / {TITLE_MAX}
        </span>
        {state.errors?.title && (
          <span id={`${id}-title-error`} className="text-sm text-red-600">
            {state.errors.title}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-body`} className="font-medium">
          Текст
        </label>
        <textarea
          id={`${id}-body`}
          name="body"
          rows={8}
          defaultValue={values.body}
          aria-invalid={Boolean(state.errors?.body)}
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        {state.errors?.body && <span className="text-sm text-red-600">{state.errors.body}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-tags`} className="font-medium">
          Теги
        </label>
        <input
          id={`${id}-tags`}
          name="tags"
          defaultValue={values.tags}
          placeholder="работа, дом"
          aria-invalid={Boolean(state.errors?.tags)}
          aria-describedby={`${id}-tags-hint ${id}-tags-error`}
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <span id={`${id}-tags-hint`} className="text-sm text-zinc-500">
          Через запятую или пробел, до 5 штук
        </span>
        {state.errors?.tags && (
          <span id={`${id}-tags-error`} className="text-sm text-red-600">
            {state.errors.tags}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {pending ? "Сохраняем…" : submitLabel}
      </button>
    </form>
  );
}
