// 404: адреса нет в карте маршрутов — маршрут path="*"
import { Link, useLocation } from "react-router";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <section className="hero">
      <h1>Такой страницы нет</h1>
      <p>
        Адреса <code>{location.pathname}</code> на сайте нет.
      </p>
      <Link to="/">На главную</Link>
    </section>
  );
}
