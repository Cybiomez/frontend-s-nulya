// 404 внутри приложения: адреса нет в карте маршрутов
import { Link, useLocation } from "react-router";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <section>
      <h1>Такой страницы нет</h1>
      <p>
        Адреса <code>{location.pathname}</code> в трекере нет.
      </p>
      <Link to="/">К привычкам</Link>
    </section>
  );
}
