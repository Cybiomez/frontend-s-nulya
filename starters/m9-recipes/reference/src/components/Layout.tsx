// Общий макет всех страниц: шапка с меню, место для страницы (Outlet) и подвал
import { useQueryClient } from "@tanstack/react-query";
import { Link, NavLink, Outlet } from "react-router";
import { useAuth } from "../store/auth.ts";
import { useFavorites } from "../store/favorites.ts";

export function Layout() {
  const count = useFavorites((state) => state.items.length);
  const user = useAuth((state) => state.user);
  const logout = useAuth((state) => state.logout);
  const queryClient = useQueryClient();

  // Вышли на странице «только для вошедших» — RequireAuth сам отправит на вход. На открытой — остаёмся
  function handleLogout() {
    logout();
    queryClient.removeQueries({ queryKey: ["me"] }); // данные прошлого пользователя — забыть
  }

  return (
    <div className="page">
      <header className="header">
        <Link className="brand" to="/">
          🍲 Рецепты
        </Link>
        <nav className="nav" aria-label="Главное меню">
          <NavLink to="/recipes">Все рецепты</NavLink>
          <NavLink to="/favorites">Избранное ({count})</NavLink>
          {user ? (
            <>
              <NavLink to="/profile">{user.firstName}</NavLink>
              <button className="link-button" type="button" onClick={handleLogout}>
                Выйти
              </button>
            </>
          ) : (
            <NavLink to="/login">Войти</NavLink>
          )}
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        Данные — DummyJSON, учебный сервер с ненастоящими рецептами.
      </footer>
    </div>
  );
}
