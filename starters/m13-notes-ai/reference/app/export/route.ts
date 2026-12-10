// Скачать все заметки одним файлом: GET /export?q=…&tag=… — урок 13.6.
// Фильтр тот же, что на главной: скачивается то, что видно в списке
import { contentDisposition, notesToMarkdown } from "@/lib/markdown";
import { listNotes } from "@/lib/notes";
import { filterNotes, firstParam } from "@/lib/search";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const filter = { q: firstParam(params.get("q") ?? ""), tag: firstParam(params.get("tag") ?? "") };
  const notes = filterNotes(await listNotes(), filter);

  const today = new Date().toISOString().slice(0, 10); // 2026-12-03
  return new Response(notesToMarkdown(notes, `Заметки — ${today}`), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": contentDisposition(`заметки-${today}.md`),
    },
  });
}
