// Карта маршрутов трекера. Всё, кроме входа, — только для вошедших
import { lazy } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout.tsx";
import { RequireAuth } from "./components/RequireAuth.tsx";
import { HabitsPage } from "./pages/HabitsPage.tsx";
import { LoginPage } from "./pages/LoginPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";

// Ленивые страницы — урок 10.4: их код в отдельных файлах сборки и загружается при первом заходе.
// lazy ждёт модуль с экспортом default, а у нас именованные — поэтому .then
const HabitPage = lazy(() =>
  import("./pages/HabitPage.tsx").then((module) => ({ default: module.HabitPage })),
);
const StatsPage = lazy(() =>
  import("./pages/StatsPage.tsx").then((module) => ({ default: module.StatsPage })),
);

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route index element={<HabitsPage />} />
          <Route path="habits/:id" element={<HabitPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
