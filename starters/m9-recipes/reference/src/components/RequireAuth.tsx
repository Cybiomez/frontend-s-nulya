// Охрана маршрутов: не вошли — на страницу входа. Откуда пришли — запоминаем в state,
// чтобы после входа вернуть обратно
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../store/auth.ts";

export function RequireAuth() {
  const token = useAuth((state) => state.accessToken);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
