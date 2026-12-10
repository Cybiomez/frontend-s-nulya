// Учебник после входа: состояние отметок и «нет связи», выбор страницы по адресу
import { useEffect, useState } from "react";
import { HomePage } from "./HomePage.tsx";
import { LessonPage } from "./LessonPage.tsx";
import { OfflineBar } from "./OfflineBar.tsx";
import { onOfflineChange } from "../data.ts";
import { useHashRoute } from "../hooks/useHashRoute.ts";
import { checksChanges, saveChanges } from "../progress.ts";
import type { SessionData } from "../session.ts";

type Props = {
  session: SessionData;
  onRetry: () => void;
};

export function Textbook({ session, onRetry }: Props) {
  // Начальные значения — из загруженной сессии. Новая сессия — новый Textbook (key в App.tsx)
  const [progress, setProgress] = useState(session.progress);
  const [offline, setOffline] = useState(session.offline);
  const route = useHashRoute();

  // Связь пропала посреди работы (data.ts перешёл на копию) — показать полосу «нет связи»
  useEffect(() => onOfflineChange(() => setOffline(true)), []);

  // Щёлкнули галочку: сразу в состояние — экран обновится, затем в зеркало и на сервер
  function changeChecks(id: string, checks: boolean[]): Promise<unknown> {
    const changes = checksChanges(id, checks);
    setProgress((current) => ({ ...current, ...changes }));
    return saveChanges(changes, !offline);
  }

  return (
    <>
      {offline && <OfflineBar onRetry={onRetry} />}
      <div className="wrapper">
        {route.page === "lesson" ? (
          <LessonPage
            key={route.id}
            id={route.id}
            modules={session.modules}
            progress={progress}
            offline={offline}
            onChecksChange={changeChecks}
          />
        ) : (
          <HomePage modules={session.modules} progress={progress} />
        )}
      </div>
    </>
  );
}
