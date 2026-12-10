// Общий макет: шапка с меню и пользователем, страница, подвал
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Suspense } from "react";
import { NavLink, Outlet } from "react-router";
import { getMe } from "../api/auth.ts";
import { dateLabel, todayKey } from "../lib/dates.ts";
import { useAuth } from "../store/auth.ts";
import styles from "./Layout.module.css";

export function Layout() {
  const token = useAuth((state) => state.accessToken);
  const logout = useAuth((state) => state.logout);
  const queryClient = useQueryClient();
  // Кто вошёл — с сервера: заодно проверяем, что токен ещё действует. Не вошли — не спрашиваем
  const me = useQuery({ queryKey: ["me"], queryFn: getMe, enabled: token !== null });

  function handleLogout() {
    logout(); // RequireAuth увидит, что токена нет, и покажет вход
    queryClient.removeQueries({ queryKey: ["me"] });
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div>
          <p className={styles.title}>Трекер привычек</p>
          <p className={styles.today}>Сегодня {dateLabel(todayKey())}</p>
        </div>
        {token && (
          <nav className={styles.nav} aria-label="Главное меню">
            <NavLink to="/" end>
              Привычки
            </NavLink>
            <NavLink to="/stats">Статистика</NavLink>
            {me.isSuccess && (
              <span className={styles.user}>
                <img src={me.data.image} alt="" width="24" height="24" />
                {me.data.firstName}
              </span>
            )}
            <button className={styles.logout} type="button" onClick={handleLogout}>
              Выйти
            </button>
          </nav>
        )}
      </header>
      <main>
        {/* Пока код ленивой страницы загружается — запасной текст. Урок 10.4 */}
        <Suspense fallback={<p>Загрузка…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <footer className={styles.footer}>
        Отметки хранятся только в этом браузере. Вход — учебный сервер DummyJSON.
      </footer>
    </div>
  );
}
