// Вход через DummyJSON. Успех — токены в хранилище, и обратно туда, откуда отправили на вход
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { Navigate, useLocation } from "react-router";
import { login } from "../api/auth.ts";
import { useAuth } from "../store/auth.ts";
import styles from "./LoginPage.module.css";

// Адрес, с которого RequireAuth отправил на вход. Зашли на /login сами — на главную
function fromPath(state: unknown): string {
  if (typeof state === "object" && state !== null && "from" in state) {
    return String(state.from);
  }
  return "/";
}

// DummyJSON отвечает по-английски — переводим то, что увидит человек
function loginError(error: Error): string {
  return error.message === "Invalid credentials" ? "Неверный логин или пароль" : error.message;
}

export function LoginPage() {
  const token = useAuth((state) => state.accessToken);
  const signIn = useAuth((state) => state.signIn);
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const mutation = useMutation({
    mutationFn: () => login(username.trim(), password),
    onSuccess: signIn,
    onError: () => setPassword(""),
  });

  if (token) {
    return <Navigate to={fromPath(location.state)} replace />;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    mutation.mutate();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h1 className={styles.title}>Вход</h1>
      <p className={styles.hint}>
        Учебный сервер DummyJSON: логин <code>emilys</code>, пароль <code>emilyspass</code>.
      </p>
      <label className={styles.label} htmlFor="username">
        Логин
      </label>
      <input
        id="username"
        className={styles.input}
        autoComplete="username"
        required
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <label className={styles.label} htmlFor="password">
        Пароль
      </label>
      <input
        id="password"
        className={styles.input}
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button className={styles.button} type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Входим…" : "Войти"}
      </button>
      {mutation.isError && (
        <p className={styles.error} role="alert">
          {loginError(mutation.error)}
        </p>
      )}
    </form>
  );
}
