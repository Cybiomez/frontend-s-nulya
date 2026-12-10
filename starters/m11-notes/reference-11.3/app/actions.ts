// Server Actions — функции, которые форма вызывает на сервере, урок 11.3.
// "use server" в начале файла: всё, что он экспортирует, выполняется только на сервере
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createNote } from "@/lib/notes";

export async function createNoteAction(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  if (!title) return; // пустой заголовок — не сохраняем. Настоящая проверка с ошибками — урок 11.5

  const id = await createNote({ title, body });
  revalidatePath("/"); // список на главной устарел — пусть Next.js покажет свежий
  redirect(`/notes/${id}`); // и сразу на страницу новой заметки
}
