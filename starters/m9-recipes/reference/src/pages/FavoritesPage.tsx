// Избранное: читается из хранилища, сервер не нужен
import { Link } from "react-router";
import { FavoriteButton } from "../components/FavoriteButton.tsx";
import { useFavorites } from "../store/favorites.ts";

export function FavoritesPage() {
  const items = useFavorites((state) => state.items);

  if (items.length === 0) {
    return (
      <section className="hero">
        <h1>Избранное</h1>
        <p>
          Пока пусто. Нажмите ♡ у рецепта в <Link to="/recipes">списке</Link>.
        </p>
      </section>
    );
  }

  return (
    <>
      <h1>Избранное</h1>
      <ul className="favorites">
        {items.map((item) => (
          <li key={item.id}>
            <img src={item.image} alt="" width="64" height="64" />
            <Link to={`/recipes/${item.id}`}>{item.name}</Link>
            <FavoriteButton recipe={item} />
          </li>
        ))}
      </ul>
    </>
  );
}
