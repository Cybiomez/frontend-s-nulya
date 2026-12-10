// Страница входа /login: форма из 8.Д без изменений. Вошли — обратно туда, откуда отправили на вход
import { Navigate, useLocation } from "react-router";
import { LoginForm } from "./LoginForm.tsx";
import * as api from "../api.ts";
import { writeText } from "../storage.ts";
import { useSession } from "../store/session.ts";

function fromPath(state: unknown): string {
  if (typeof state === "object" && state !== null && "from" in state) {
    return String(state.from);
  }
  return "/";
}

export function LoginPage() {
  const loggedIn = useSession((state) => state.loggedIn);
  const message = useSession((state) => state.message);
  const signIn = useSession((state) => state.signIn);
  const location = useLocation();

  if (loggedIn) {
    return <Navigate to={fromPath(location.state)} replace />;
  }

  async function handleLogin(login: string, password: string) {
    const data = await api.login(login, password); // ошибку покажет сама форма
    writeText("my:name", data.name);
    signIn(); // loggedIn стал true — эта страница перерисуется и уйдёт по <Navigate>
  }

  return <LoginForm message={message} onLogin={handleLogin} />;
}
