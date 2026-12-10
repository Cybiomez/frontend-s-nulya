// Главный компонент: вошли или нет, загрузка учебника, шапка и подвал
import { useEffect, useState } from "react";
import { Header } from "./components/Header.tsx";
import { LoginForm } from "./components/LoginForm.tsx";
import { StateMessage } from "./components/StateMessage.tsx";
import { Textbook } from "./components/Textbook.tsx";
import * as api from "./api.ts";
import { useFetch } from "./hooks/useFetch.ts";
import { forgetSession, loadSession } from "./session.ts";
import { writeText } from "./storage.ts";

export function App() {
  const [loggedIn, setLoggedIn] = useState(() => api.getToken() !== null);
  const [loginMessage, setLoginMessage] = useState("");
  // Номер запуска: каждый вход и «Повторить» — новый номер, а значит, новая загрузка в useFetch
  const [attempt, setAttempt] = useState(1);
  const session = useFetch(loggedIn ? `start-${attempt}` : null, loadSession);

  // Сервер ответил 401 на любой запрос: токен истёк, вышли на другом устройстве, сменили пароль
  useEffect(() => {
    api.onUnauthorized(() => {
      forgetSession();
      setLoginMessage("Сеанс закончился. Войдите заново.");
      setLoggedIn(false);
    });
    return () => api.onUnauthorized(() => {});
  }, []);

  async function handleLogin(login: string, password: string) {
    const data = await api.login(login, password); // ошибку покажет сама форма
    writeText("my:name", data.name);
    setLoginMessage("");
    setAttempt((n) => n + 1);
    setLoggedIn(true);
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch (error) {
      console.error(error); // нет связи — не беда: токен в браузере всё равно забыт
    }
    forgetSession();
    location.hash = "";
    setLoggedIn(false);
  }

  function retry() {
    setAttempt((n) => n + 1);
  }

  let page;
  if (session.status === "idle") {
    page = <LoginForm message={loginMessage} onLogin={handleLogin} />;
  } else if (session.status === "loading") {
    page = <StateMessage text="Загрузка…" />;
  } else if (session.status === "error") {
    page = <StateMessage title="Учебник не загрузился" text={session.message} onRetry={retry} />;
  } else {
    page = <Textbook key={attempt} session={session.data} onRetry={retry} />;
  }

  return (
    <>
      <Header
        name={session.status === "success" ? session.data.name : null}
        onLogout={handleLogout}
      />
      {session.status === "success" ? page : <div className="wrapper">{page}</div>}
      <footer className="foot">
        <div className="wrapper">Мой интерфейс к учебнику «Фронтенд с нуля»</div>
      </footer>
    </>
  );
}
