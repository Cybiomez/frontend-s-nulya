// Все рецепты с фильтром по метке. Метка — в адресе: /recipes?tag=Italian, ссылкой можно поделиться
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router";
import { RecipeCard } from "../components/RecipeCard.tsx";
import { getRecipes } from "../api.ts";

const TAGS = ["Italian", "Asian", "Indian", "Mexican", "Quick"]; // метки, у которых на сервере есть рецепты

export function RecipesPage() {
  const [searchParams] = useSearchParams();
  const tag = searchParams.get("tag") ?? "";
  // Ключ кэша — что загружаем. Другая метка — другой ключ — свой запрос и своя запись в кэше
  const recipes = useQuery({
    queryKey: ["recipes", tag],
    queryFn: () => getRecipes(tag),
  });

  return (
    <>
      <h1>{tag ? `Рецепты: ${tag}` : "Все рецепты"}</h1>
      <p className="tags">
        <Link to="/recipes">Все</Link>
        {TAGS.map((item) => (
          <Link key={item} to={`/recipes?tag=${item}`}>
            {item}
          </Link>
        ))}
      </p>

      {recipes.isPending && <p>Загрузка…</p>}
      {recipes.isFetching && !recipes.isPending && <p className="hint">Обновляем…</p>}
      {recipes.isError && (
        <p className="error">
          {recipes.error.message}{" "}
          <button type="button" onClick={() => recipes.refetch()}>
            Повторить
          </button>
        </p>
      )}
      {recipes.isSuccess && recipes.data.recipes.length === 0 && (
        <p>Рецептов с такой меткой нет.</p>
      )}
      {recipes.isSuccess && (
        <div className="grid">
          {recipes.data.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </>
  );
}
