// Заготовка урока 9.1: пока одна страница — все рецепты, загрузка своим хуком из урока 8.6.
// В уроке 9.1 здесь появится карта маршрутов, а этот список переедет в pages/RecipesPage.tsx
import { RecipeCard } from "./components/RecipeCard.tsx";
import { getRecipes } from "./api.ts";
import { useFetch } from "./hooks/useFetch.ts";

export function App() {
  // Ключ "" — «без метки», то есть все рецепты: getRecipes получит его как tag
  const recipes = useFetch("", getRecipes);

  return (
    <div className="page">
      <header className="header">
        <span className="brand">🍲 Рецепты</span>
      </header>
      <main className="main">
        <h1>Все рецепты</h1>
        {recipes.status === "loading" && <p>Загрузка…</p>}
        {recipes.status === "error" && <p className="error">{recipes.message}</p>}
        {recipes.status === "success" && (
          <div className="grid">
            {recipes.data.recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </main>
      <footer className="footer">
        Данные — DummyJSON, учебный сервер с ненастоящими рецептами.
      </footer>
    </div>
  );
}
