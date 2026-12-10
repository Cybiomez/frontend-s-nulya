// Карточка рецепта в списке: картинка, название, время и оценка
import type { RecipeSummary } from "../types.ts";

export function RecipeCard({ recipe }: { recipe: RecipeSummary }) {
  return (
    <article className="card">
      <img className="card__image" src={recipe.image} alt="" loading="lazy" />
      <div className="card__body">
        <h2 className="card__title">{recipe.name}</h2>
        <p className="card__meta">
          {recipe.cookTimeMinutes} мин · ★ {recipe.rating}
        </p>
      </div>
    </article>
  );
}
