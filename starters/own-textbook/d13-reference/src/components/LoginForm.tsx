// Форма входа. onLogin — промис: успех — App сам покажет учебник, ошибка — текст под формой
import { useRef, useState } from "react";
import type { SubmitEvent } from "react";

type Props = {
  message: string; // «Сеанс закончился…» — или пусто
  onLogin: (login: string, password: string) => Promise<void>;
};

export function LoginForm({ message, onLogin }: Props) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(message);
  const passwordInput = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onLogin(login.trim(), password);
      // успех: App уже показывает загрузку, этой формы больше нет на странице
    } catch (err) {
      // сервер присылает понятный текст: «Неверный логин или пароль»
      setError(err instanceof Error ? err.message : String(err));
      setPassword("");
      passwordInput.current?.focus();
      setBusy(false);
    }
  }

  return (
    <form className="login" onSubmit={handleSubmit}>
      <h1 className="login__title">Вход</h1>
      <p className="login__lead">Логин и пароль — те же, что на официальном сайте учебника.</p>
      <div className="login__field">
        <label htmlFor="login">Логин</label>
        <input
          id="login"
          className="login__input"
          autoComplete="username"
          required
          autoFocus
          value={login}
          onChange={(event) => setLogin(event.target.value)}
        />
      </div>
      <div className="login__field">
        <label htmlFor="password">Пароль</label>
        <input
          id="password"
          className="login__input"
          type="password"
          autoComplete="current-password"
          required
          ref={passwordInput}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <button className="button" type="submit" disabled={busy}>
        {busy ? "Входим…" : "Войти"}
      </button>
      <p className="login__error" role="alert">
        {error}
      </p>
    </form>
  );
}
