// Правка заметки: /notes/5/edit — урок 11.5, теги — урок 13.6
import { notFound } from "next/navigation";
import { updateNoteAction } from "@/app/actions";
import { NoteForm } from "@/components/NoteForm";
import { parseId } from "@/lib/format";
import { getNote } from "@/lib/notes";
import { formatTags } from "@/lib/tags";

export const metadata = { title: "Правка" };

export default async function EditNotePage({ params }: PageProps<"/notes/[id]/edit">) {
  const id = parseId((await params).id);
  const note = id ? await getNote(id) : null;
  if (!note) notFound();

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Правка заметки</h1>
      {/* bind: id заметки — первым аргументом Server Action, остальное передаст форма */}
      <NoteForm
        action={updateNoteAction.bind(null, note.id)}
        initial={{ title: note.title, body: note.body, tags: formatTags(note.tags) }}
        submitLabel="Сохранить"
      />
    </>
  );
}
