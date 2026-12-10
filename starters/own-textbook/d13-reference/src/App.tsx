// Карта сайта: какой адрес — какая страница. Всё, кроме входа, — только для вошедших
import { useEffect } from "react";
import { Route, Routes, useParams } from "react-router";
import { HomePage } from "./components/HomePage.tsx";
import { Layout } from "./components/Layout.tsx";
import { LessonPage } from "./components/LessonPage.tsx";
import { LoginPage } from "./components/LoginPage.tsx";
import { NotFoundPage } from "./components/NotFoundPage.tsx";
import { RequireAuth } from "./components/RequireAuth.tsx";
import { StatsPage } from "./components/StatsPage.tsx";
import { Textbook } from "./components/Textbook.tsx";
import * as api from "./api.ts";
import { endSession } from "./store/session.ts";

// Другой урок — другой LessonPage: key сбрасывает его состояние, как в 8.Д.
// Без key React Router оставил бы тот же компонент и только поменял бы id
function LessonRoute() {
  const { id = "" } = useParams();
  return <LessonPage key={id} id={id} />;
}

export function App() {
  // Сервер ответил 401 на любой запрос: токен истёк, вышли на другом устройстве, сменили пароль
  useEffect(() => {
    api.onUnauthorized(() => endSession("Сеанс закончился. Войдите заново."));
    return () => api.onUnauthorized(() => {});
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<Textbook />}>
            <Route index element={<HomePage />} />
            <Route path="lessons/:id" element={<LessonRoute />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
