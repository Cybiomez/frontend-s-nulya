// Статичная страница «О проекте» — урок 11.1, плюс погода из кэша — урок 11.3
import type { Metadata } from "next";
import { cacheLife } from "next/cache";

export const metadata: Metadata = { title: "О проекте" };

type Weather = { current: { temperature_2m: number } };

// "use cache": результат запоминается и раздаётся всем, а не запрашивается на каждый заход.
// cacheLife("hours") — обновлять примерно раз в час
async function getMoscowTemperature(): Promise<number | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.62&current=temperature_2m",
    );
    if (!res.ok) return null;
    const data: Weather = await res.json();
    return Math.round(data.current.temperature_2m);
  } catch {
    return null; // нет связи — страница всё равно откроется, просто без погоды
  }
}

export default async function AboutPage() {
  const temperature = await getMoscowTemperature();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">О проекте</h1>
      <p className="mb-4">
        Заметки на Next.js: страницы собирает сервер, данные лежат в базе, формы отправляются через
        Server Actions. Проект модуля 11 учебника «Фронтенд с нуля».
      </p>
      {temperature !== null && <p className="text-zinc-500">В Москве сейчас {temperature} °C.</p>}
    </>
  );
}
