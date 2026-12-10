// Типы ответов DummyJSON — только те поля, что нужны песочнице. Документация: dummyjson.com/docs/recipes

// Рецепт в списке: GET recipes?select=… возвращает не все поля
export type RecipeSummary = {
  id: number;
  name: string;
  image: string;
  tags: string[];
  rating: number;
  cookTimeMinutes: number;
  difficulty: string;
};

// Рецепт целиком: GET recipes/<id>
export type Recipe = RecipeSummary & {
  ingredients: string[];
  instructions: string[];
  servings: number;
  cuisine: string;
};

// Список приходит страницей: { recipes, total, skip, limit }
export type RecipeList = {
  recipes: RecipeSummary[];
  total: number;
};

// Пользователь DummyJSON: GET auth/me — урок 9.4
export type User = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

// POST auth/login: пользователь и два токена
export type LoginResponse = User & {
  accessToken: string;
  refreshToken: string;
};

// POST auth/refresh: новая пара токенов
export type Tokens = {
  accessToken: string;
  refreshToken: string;
};
