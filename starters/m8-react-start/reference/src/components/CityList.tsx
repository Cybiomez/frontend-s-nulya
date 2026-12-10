// Список карточек. Сам ничего не хранит: города и обработчики приходят из App
import { CityCard } from "./CityCard.tsx";
import type { City } from "../types.ts";

type Props = {
  cities: City[];
  selectedId: string | null;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onSelect: (id: string) => void;
};

export function CityList({ cities, selectedId, onToggle, onRemove, onSelect }: Props) {
  if (cities.length === 0) {
    return <p className="empty">Список пуст. Добавьте город в форме ниже.</p>;
  }
  return (
    <ul className="cities">
      {cities.map((city) => (
        <li key={city.id}>
          <CityCard
            city={city}
            selected={city.id === selectedId}
            onToggle={onToggle}
            onRemove={onRemove}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  );
}
