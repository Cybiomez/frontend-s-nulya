// Кнопка «в избранное». Состояние берёт из хранилища сама — пропсы через родителей не нужны
import { useFavorites } from "../store/favorites.ts";
import type { Favorite } from "../store/favorites.ts";

export function FavoriteButton({ recipe }: { recipe: Favorite }) {
  const active = useFavorites((state) => state.items.some((item) => item.id === recipe.id));
  const toggle = useFavorites((state) => state.toggle);

  return (
    <button
      className="fav"
      type="button"
      aria-pressed={active}
      aria-label={`${recipe.name}: в избранное`}
      onClick={() => toggle(recipe)}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}
