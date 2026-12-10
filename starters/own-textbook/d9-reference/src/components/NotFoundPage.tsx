// 404: адреса нет в карте маршрутов
import { Link, useLocation } from "react-router";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <section className="hero">
      <h1 className="hero__title">Такой страницы нет</h1>
      <p className="hero__lead">
        Адреса <code>{location.pathname}</code> в учебнике нет.
      </p>
      <Link to="/">К оглавлению</Link>
    </section>
  );
}
