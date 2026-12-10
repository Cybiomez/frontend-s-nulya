// Шапка: название, оглавление, имя и «Выйти» (только после входа), переключатель темы
import { toggleTheme } from "../theme.ts";

type Props = {
  name: string | null; // null — не вошли: имени и «Выйти» нет
  onLogout: () => void;
};

export function Header({ name, onLogout }: Props) {
  return (
    <header className="top">
      <div className="wrapper top__inner">
        <a className="brand" href="#/">
          Мой учебник
        </a>
        <nav className="top__nav" aria-label="Главное меню">
          <a href="#/">Оглавление</a>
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
