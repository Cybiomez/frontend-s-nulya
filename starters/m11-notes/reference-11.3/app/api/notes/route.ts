// Свой API: GET /api/notes — список заметок в JSON для других программ — урок 11.3.
// Свой интерфейс сайта сюда не ходит: ему хватает серверных компонентов и Server Actions
import { listNotes } from "@/lib/notes";

export async function GET(request: Request) {
  // Секрет — переменная окружения сервера: без NEXT_PUBLIC_, в браузер не попадает
  const token = process.env.NOTES_API_TOKEN;
  if (!token || request.headers.get("authorization") !== `Bearer ${token}`) {
    return Response.json({ error: "Нужен токен" }, { status: 401 });
  }
  const notes = await listNotes();
  return Response.json(notes);
}
