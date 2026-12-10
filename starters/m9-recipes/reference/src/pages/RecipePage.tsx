// Один рецепт: /recipes/:id. id берём из адреса, рецепт — из кэша или с сервера
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { FavoriteButton } from "../components/FavoriteButton.tsx";
import { RateRecipe } from "../components/RateRecipe.tsx";
import { ApiError, getRecipe } from "../api.ts";

export function RecipePage() {
  const { id = "" } = useParams();
  const recipe = useQuery({
    queryKey: ["recipe", id],
    queryFn: () => getRecipe(id),
  });

  if (recipe.isPending) {
    return <p>Загрузка…</p>;
  }
  if (recipe.isError) {
    const notFound = recipe.error instanceof ApiError && recipe.error.status === 404;
    return (
      <section className="hero">
        <h1>{notFound ? "Такого рецепта нет" : "Не загрузилось"}</h1>
        <p>{recipe.error.message}</p>
        <Link to="/recipes">← Все рецепты</Link>
      </section>
    );
  }

  const data = recipe.data;
  return (
    <article className="recipe">
      <p>
        <Link to="/recipes">← Все рецепты</Link>
      </p>
      <img className="recipe__image" src={data.image} alt="" />
      <h1>{data.name}</h1>
      <p className="card__meta">
        {data.cuisine} · {data.cookTimeMinutes} мин · порций: {data.servings} · ★ {data.rating}
      </p>
      <p className="tags">
        {data.tags.map((tag) => (
          <Link key={tag} to={`/recipes?tag=${tag}`}>
            {tag}
          </Link>
        ))}
      </p>
      <FavoriteButton recipe={data} />
      <RateRecipe id={id} />
      <h2>Ингредиенты</h2>
      <ul>
        {data.ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>Как готовить</h2>
      <ol>
        {data.instructions.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  );
}
