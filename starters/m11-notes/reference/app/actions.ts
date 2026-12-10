// Server Actions — функции, которые форма вызывает на сервере, урок 11.3 и 11.5.
// "use server" в начале файла: всё, что он экспортирует, выполняется только на сервере
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createNote, deleteNote, updateNote } from "@/lib/notes";
import { parseNote, type FormState } from "@/lib/note-schema";

export async function createNoteAction(_prev: FormState, formData: FormData): Promise<FormState> {
  // Проверка — на сервере: форму в браузере можно обойти, а сюда придёт любой запрос
  const parsed = parseNote(formData);
  if (parsed.errors) return { errors: parsed.errors, values: parsed.values };

  const id = await createNote(parsed.data);
  console.log(`Новая заметка #${id}: ${parsed.data.title.length} символов в заголовке`); // Vercel → Logs, урок 11.4
  revalidatePath("/"); // список на главной устарел — пусть Next.js покажет свежий
  redirect(`/notes/${id}`);
}

export async function updateNoteAction(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = parseNote(formData);
  if (parsed.errors) return { errors: parsed.errors, values: parsed.values };

  const found = await updateNote(id, parsed.data);
  if (!found) redirect("/"); // заметку уже удалили — на главную
  revalidatePath("/");
  revalidatePath(`/notes/${id}`);
  redirect(`/notes/${id}`);
}

export async function deleteNoteAction(id: number): Promise<void> {
  await deleteNote(id);
  revalidatePath("/");
}

// Удалить со страницы заметки — и вернуться к списку
export async function deleteNoteAndGoHomeAction(id: number): Promise<void> {
  await deleteNote(id);
  revalidatePath("/");
  redirect("/");
}
