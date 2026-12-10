// Карточка города. Стили — CSS Modules, классы по условию — clsx (урок 8.7)
import clsx from "clsx";
import type { City } from "../types.ts";
import styles from "./CityCard.module.css";

type Props = {
  city: City;
  selected: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onSelect: (id: string) => void;
};

export function CityCard({ city, selected, onToggle, onRemove, onSelect }: Props) {
  return (
    <article className={clsx(styles.card, selected && styles.selected)}>
      <h3 className={styles.name}>{city.name}</h3>
      <span className={clsx(styles.badge, city.visited && styles.visited)}>
        {city.visited ? "Посещён" : "В планах"}
      </span>
      {city.note && (
        <details className={styles.note}>
          <summary>Заметка</summary>
          {city.note}
        </details>
      )}
      <div className={styles.actions}>
        <button className="button" type="button" onClick={() => onSelect(city.id)}>
          Погода
        </button>
        <button className="button button--ghost" type="button" onClick={() => onToggle(city.id)}>
          {city.visited ? "Вернуть в планы" : "Посещён"}
        </button>
        <button
          className="button button--danger"
          type="button"
          onClick={() => onRemove(city.id)}
          aria-label={`Удалить ${city.name}`}
        >
          ×
        </button>
      </div>
    </article>
  );
}
