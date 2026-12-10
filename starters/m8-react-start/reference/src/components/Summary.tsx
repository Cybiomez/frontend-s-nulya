// Сводка: сколько городов посещено. Оформление — классами Tailwind (урок 8.7)
import type { City } from "../types.ts";

type Props = {
  cities: City[];
};

export function Summary({ cities }: Props) {
  const visited = cities.filter((city) => city.visited).length;
  const percent = cities.length === 0 ? 0 : Math.round((visited / cities.length) * 100);

  return (
    <div className="max-w-md">
      <p className="text-lg">
        Посещено {visited} из {cities.length}
      </p>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-stone-200">
        {/* Ширина зависит от данных — её не задать классом заранее, поэтому style */}
        <div
          className="h-full rounded-full bg-emerald-700 transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
