// Охрана: не вошли — на /login, а куда шли — в state, чтобы вернуть после входа (урок 9.4)
import { Navigate, Outlet, useLocation } from "react-router";
import { useSession } from "../store/session.ts";

export function RequireAuth() {
  const loggedIn = useSession((state) => state.loggedIn);
  const location = useLocation();

  if (!loggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
