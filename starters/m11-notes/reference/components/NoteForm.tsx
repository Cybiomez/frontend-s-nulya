// Форма заметки: создание и правка — уроки 11.3 и 11.5.
// Клиентский компонент: у него есть состояние (счётчик символов) и ответ сервера с ошибками
"use client";

import { useActionState, useId, useState } from "react";
import type { FormState } from "@/lib/note-schema";
import type { NoteInput } from "@/lib/types";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  initial?: NoteInput;
  submitLabel: string;
};

const TITLE_MAX = 100;

export function NoteForm({ action, initial, submitLabel }: Props) {
  // useActionState: вызывает Server Action, хранит его ответ и знает, идёт ли отправка
  const [state, formAction, pending] = useActionState(action, {});
  const values = state.values ?? initial ?? { title: "", body: "" };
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
