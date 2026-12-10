// Страница урока: оглавление сбоку, текст, галочки, «Назад» и «Дальше».
// Урок — из кэша TanStack Query или с сервера, отметка — оптимистичная мутация (queries.ts)
import { useEffect } from "react";
import { Link } from "react-router";
import { LessonContent } from "./LessonContent.tsx";
import { Pager } from "./Pager.tsx";
import { Toc } from "./Toc.tsx";
import { getLessonInfo } from "../data.ts";
import { useTextbook } from "../hooks/useTextbook.ts";
import { checksChanges, getChecks, isDone, setLast } from "../progress.ts";
import { useLesson, useSaveChecks } from "../queries.ts";
import { useSession } from "../store/session.ts";

export function LessonPage({ id }: { id: string }) {
  const { modules, progress } = useTextbook();
  const info = getLessonInfo(modules, id);
  // Нет в оглавлении — не загружаем
  const lesson = useLesson(info ? id : null);
  const save = useSaveChecks();
  const offline = useSession((state) => state.offline);

  useEffect(() => {
    if (info) {
      document.title = `${info.num} ${info.title} — Мой учебник`;
      setLast(id);
    }
    window.scrollTo(0, 0);
  }, [id, info]);

  if (!info) {
    return (
      <section className="hero">
        <h1 className="hero__title">Такого урока нет</h1>
        <Link to="/">К оглавлению</Link>
      </section>
    );
  }

  // Что написать под уроком — по состоянию мутации, своего состояния не нужно
  let syncNote = "";
  if (save.isPending) {
    syncNote = "Сохраняем…";
  } else if (save.isError) {
    syncNote = `Не сохранилось на сервере: ${save.error.message}. Отметка отменена.`;
  } else if (save.isSuccess) {
    syncNote = offline
      ? "Нет связи: отметка сохранена только в этом браузере."
      : "Сохранено на сервере.";
  }

  const kind = info.optional ? "необязательный урок" : `урок ${info.num}`;

  return (
    <div className="layout">
      <aside className="side">
        <Toc modules={modules} progress={progress} currentId={id} currentModule={info.module} />
      </aside>
      <main className="lesson">
        <p className="kicker">
          Модуль {info.module} · {kind}
        </p>
        <h1 className="lesson__title">{info.title}</h1>
        {isDone(progress, id) && <p className="done-note">✓ Урок пройден</p>}

        {lesson.isPending && <p className="lesson__lead">Загрузка…</p>}
        {lesson.isError && <p className="lesson__lead">{lesson.error.message}</p>}
        {lesson.isSuccess && lesson.data === null && (
          <p className="lesson__lead">
            Нет связи с сервером, а в запасной копии этого урока нет. Попробуйте позже.
          </p>
        )}
        {lesson.isSuccess && lesson.data !== null && (
          <>
            <p className="lesson__lead">{lesson.data.lead}</p>
            <LessonContent
              html={lesson.data.html}
              checks={getChecks(progress, id)}
              onChecksChange={(checks) => save.mutate(checksChanges(id, checks))}
            />
            <p className="sync-note" role="status">
              {syncNote}
            </p>
            <Pager lesson={lesson.data} />
          </>
        )}
      </main>
    </div>
  );
}
