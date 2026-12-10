// Вход через DummyJSON. Успех — токены в хранилище, и сразу обратно туда, откуда отправили на вход
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { Navigate, useLocation } from "react-router";
import { login } from "../api.ts";
import { useAuth } from "../store/auth.ts";

// Откуда пришли: RequireAuth кладёт адрес в state. Прямой заход на /login — в профиль
function fromPath(state: unknown): string {
  if (typeof state === "object" && state !== null && "from" in state) {
    return String(state.from);
  }
  return "/profile";
}

export function LoginPage() {
  const token = useAuth((state) => state.accessToken);
  const signIn = useAuth((state) => state.signIn);
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const mutation = useMutation({
    mutationFn: () => login(username.trim(), password),
    onSuccess: signIn, // токен появился — компонент перерисуется и уйдёт по <Navigate> ниже
  });

  if (token) {
    return <Navigate to={fromPath(location.state)} replace />;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    mutation.mutate();
  }

  return (
    <form className="login" onSubmit={handleSubmit}>
      <h1>Вход</h1>
      <p className="hint">
        Учебная учётная запись DummyJSON: логин <code>emilys</code>, пароль <code>emilyspass</code>.
      </p>
      <label htmlFor="username">Логин</label>
      <input
        id="username"
        autoComplete="username"
        required
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <label htmlFor="password">Пароль</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button className="button" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Входим…" : "Войти"}
      </button>
      {mutation.isError && (
        <p className="error" role="alert">
          {mutation.error.message === "Invalid credentials"
            ? "Неверный логин или пароль"
            : mutation.error.message}
        </p>
      )}
    </form>
  );
}
