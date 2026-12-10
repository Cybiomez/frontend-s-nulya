// Новая заметка: /notes/new — урок 11.3
import { createNoteAction } from "@/app/actions";
import { NoteForm } from "@/components/NoteForm";

export const metadata = { title: "Новая заметка" };

export default function NewNotePage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Новая заметка</h1>
      <NoteForm action={createNoteAction} submitLabel="Создать" />
    </>
  );
}
