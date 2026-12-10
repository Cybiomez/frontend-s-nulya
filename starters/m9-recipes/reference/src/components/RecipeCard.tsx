// Карточка рецепта в списке: картинка, название-ссылка, время и оценка
import { Link } from "react-router";
import { FavoriteButton } from "./FavoriteButton.tsx";
import type { RecipeSummary } from "../types.ts";

export function RecipeCard({ recipe }: { recipe: RecipeSummary }) {
  return (
    <article className="card">
      <img className="card__image" src={recipe.image} alt="" loading="lazy" />
      <div className="card__body">
        <h2 className="card__title">
          <Link to={`/recipes/${recipe.id}`}>{recipe.name}</Link>
        </h2>
        <p className="card__meta">
          {recipe.cookTimeMinutes} мин · ★ {recipe.rating}
        </p>
        <FavoriteButton recipe={recipe} />
      </div>
    </article>
  );
}
