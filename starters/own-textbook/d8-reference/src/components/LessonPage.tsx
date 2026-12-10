// Страница урока: оглавление сбоку, текст, галочки, «Назад» и «Дальше»
import { useEffect, useState } from "react";
import { LessonContent } from "./LessonContent.tsx";
import { Pager } from "./Pager.tsx";
import { Toc } from "./Toc.tsx";
import { getLessonInfo, loadLesson } from "../data.ts";
import { useFetch } from "../hooks/useFetch.ts";
import { getChecks, isDone, setLast } from "../progress.ts";
import type { Module, Progress } from "../types.ts";

type Props = {
  id: string;
  modules: Module[];
  progress: Progress;
  offline: boolean;
  onChecksChange: (id: string, checks: boolean[]) => Promise<unknown>;
};

export function LessonPage({ id, modules, progress, offline, onChecksChange }: Props) {
  const info = getLessonInfo(id);
  // Урок с сервера (или из копии) — свой хук из урока 8.6. Нет в оглавлении — не загружаем
  const lesson = useFetch(info ? id : null, loadLesson);
  const [syncNote, setSyncNote] = useState(""); // «Сохранено на сервере» или что пошло не так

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
        <a href="#/">К оглавлению</a>
      </section>
    );
  }

  async function handleChecks(checks: boolean[]) {
    const request = onChecksChange(id, checks);
    setSyncNote(offline ? "Нет связи: отметка сохранена только в этом браузере." : "Сохраняем…");
    try {
      await request;
      if (!offline) {
        setSyncNote("Сохранено на сервере.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setSyncNote(`Не сохранилось на сервере: ${message}`);
    }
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

        {lesson.status === "loading" && <p className="lesson__lead">Загрузка…</p>}
        {lesson.status === "error" && <p className="lesson__lead">{lesson.message}</p>}
        {lesson.status === "success" && lesson.data === undefined && (
          <p className="lesson__lead">
            Нет связи с сервером, а в запасной копии этого урока нет. Попробуйте позже.
          </p>
        )}
        {lesson.status === "success" && lesson.data !== undefined && (
          <>
            <p className="lesson__lead">{lesson.data.lead}</p>
            <LessonContent
              html={lesson.data.html}
              checks={getChecks(progress, id)}
              onChecksChange={handleChecks}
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
