// Профиль — только для вошедших (маршрут внутри RequireAuth). Данные — GET auth/me с токеном
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api.ts";

export function ProfilePage() {
  const me = useQuery({ queryKey: ["me"], queryFn: getMe });

  if (me.isPending) {
    return <p>Загрузка…</p>;
  }
  if (me.isError) {
    return <p className="error">{me.error.message}</p>;
  }
  return (
    <section className="profile">
      <img src={me.data.image} alt="" width="96" height="96" />
      <h1>
        {me.data.firstName} {me.data.lastName}
      </h1>
      <p>
        Логин: {me.data.username} · {me.data.email}
      </p>
    </section>
  );
}
