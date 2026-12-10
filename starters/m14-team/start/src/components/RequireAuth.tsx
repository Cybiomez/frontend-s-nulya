// Охрана маршрутов: не вошли — на вход, а адрес, куда шли, — в state, чтобы вернуть после входа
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
