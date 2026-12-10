// Общий макет: шапка, полоса «нет связи», страница по адресу, подвал
import { Outlet } from "react-router";
import { Header } from "./Header.tsx";
import { OfflineBar } from "./OfflineBar.tsx";
import * as api from "../api.ts";
import { useName } from "../queries.ts";
import { queryClient } from "../queryClient.ts";
import { endSession, useSession } from "../store/session.ts";

export function Layout() {
  const loggedIn = useSession((state) => state.loggedIn);
  const offline = useSession((state) => state.offline);
  const setOffline = useSession((state) => state.setOffline);
  const name = useName(loggedIn);

  async function handleLogout() {
    try {
      await api.logout();
    } catch (error) {
      console.error(error); // нет связи — не беда: токен в браузере всё равно забыт
    }
    endSession();
  }

  // «Повторить» на полосе: снова на сервер, а все данные в кэше — устаревшие, загрузить заново
  function retry() {
    setOffline(false);
    void queryClient.invalidateQueries();
  }

  return (
    <>
      <Header name={loggedIn ? (name.data ?? "") : null} onLogout={handleLogout} />
      {loggedIn && offline && <OfflineBar onRetry={retry} />}
      <div className="wrapper">
        <Outlet />
      </div>
      <footer className="foot">
        <div className="wrapper">Мой интерфейс к учебнику «Фронтенд с нуля»</div>
      </footer>
    </>
  );
}
