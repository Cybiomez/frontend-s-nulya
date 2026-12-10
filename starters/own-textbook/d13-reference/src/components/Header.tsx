// Шапка: название, оглавление, имя и «Выйти» (только после входа), переключатель темы.
// В 9.Д ссылки — Link из React Router, в 13.Д — «Статистика»
import { Link } from "react-router";
import { toggleTheme } from "../theme.ts";

type Props = {
  name: string | null; // null — не вошли: имени и «Выйти» нет
  onLogout: () => void;
};

export function Header({ name, onLogout }: Props) {
  return (
    <header className="top">
      <div className="wrapper top__inner">
        <Link className="brand" to="/">
          Мой учебник
        </Link>
        <nav className="top__nav" aria-label="Главное меню">
          <Link to="/">Оглавление</Link>
          {name !== null && <Link to="/stats">Статистика</Link>}
          {name !== null && (
            <span className="user">
              <span className="user__name">{name}</span>
              <button className="logout" type="button" onClick={onLogout}>
                Выйти
              </button>
            </span>
          )}
          <button
            className="theme-toggle"
            type="button"
            aria-label="Сменить тему"
            onClick={toggleTheme}
          >
            ◐
          </button>
        </nav>
      </div>
    </header>
  );
}
