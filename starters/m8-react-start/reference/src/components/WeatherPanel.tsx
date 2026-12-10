// Погода в выбранном городе. Загрузка — свой хук useFetch (урок 8.6)
import { getWeather } from "../api.ts";
import { useFetch } from "../hooks/useFetch.ts";
import type { City } from "../types.ts";

type Props = {
  city: City | null;
};

export function WeatherPanel({ city }: Props) {
  const weather = useFetch(city ? city.name : null, getWeather);

  if (weather.status === "idle") {
    return <p className="status">Нажмите «Погода» в карточке — здесь появится температура.</p>;
  }
  if (weather.status === "loading") {
    return <p className="status">Загружаем погоду…</p>;
  }
  if (weather.status === "error") {
    return <p className="status status--error">{weather.message}</p>;
  }
  const { place, temperature } = weather.data;
  return (
    <div className="weather">
      <p className="weather__temp">{Math.round(temperature)}°</p>
      <p className="status">
        {place.name}, {place.region}
      </p>
    </div>
  );
}
