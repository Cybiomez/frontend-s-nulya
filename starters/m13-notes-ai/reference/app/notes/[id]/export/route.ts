// Скачать заметку в Markdown: GET /notes/5/export — урок 13.6.
// Обработчик маршрута (Route Handler, урок 11.3): отвечает файлом, а не страницей
import { parseId } from "@/lib/format";
import { contentDisposition, fileName, noteToMarkdown } from "@/lib/markdown";
import { getNote } from "@/lib/notes";

export async function GET(_request: Request, { params }: RouteContext<"/notes/[id]/export">) {
  const id = parseId((await params).id); // params — Promise, как у страниц
  const note = id ? await getNote(id) : null;
  if (!note) {
    return new Response("Такой заметки нет", { status: 404 });
  }
  return new Response(noteToMarkdown(note), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": contentDisposition(fileName(note.title)),
    },
  });
}
