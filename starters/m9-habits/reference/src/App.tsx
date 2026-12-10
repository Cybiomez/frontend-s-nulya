// Карта маршрутов трекера. Всё, кроме входа, — только для вошедших
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout.tsx";
import { RequireAuth } from "./components/RequireAuth.tsx";
import { HabitPage } from "./pages/HabitPage.tsx";
import { HabitsPage } from "./pages/HabitsPage.tsx";
import { LoginPage } from "./pages/LoginPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { StatsPage } from "./pages/StatsPage.tsx";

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
