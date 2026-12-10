// Всё общение с DummyJSON — в одном файле. Компоненты не знают адресов и заголовков
import type { Recipe, RecipeList } from "./types.ts";

const API = "https://dummyjson.com";

// Ошибка с кодом ответа: по нему видно, «нет такого рецепта» (404) или «войдите заново» (401)
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Один запрос: JSON туда и обратно, понятная ошибка. DummyJSON присылает {"message": "…"}
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API}/${path}`, init);
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null && "message" in data
        ? String(data.message)
        : `Ошибка сервера: ${response.status}`;
    throw new ApiError(message, response.status);
  }
  return data as T;
}

function sendJSON(method: "POST" | "PUT", body: unknown): RequestInit {
  return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
}

// ---------- Рецепты: уроки 9.1–9.3 ----------

const LIST_FIELDS = "select=name,image,tags,rating,cookTimeMinutes,difficulty";

// tag — фильтр по метке: "Italian". Пустая строка — все рецепты
export function getRecipes(tag: string): Promise<RecipeList> {
  const path = tag ? `recipes/tag/${encodeURIComponent(tag)}` : "recipes";
  return request<RecipeList>(`${path}?limit=0&${LIST_FIELDS}`);
}

export function getRecipe(id: string): Promise<Recipe> {
  return request<Recipe>(`recipes/${encodeURIComponent(id)}`);
}

// Оценить рецепт. DummyJSON только притворяется, что сохранил: отвечает обновлённым рецептом
export function rateRecipe(id: string, rating: number): Promise<Recipe> {
  return request<Recipe>(`recipes/${encodeURIComponent(id)}`, sendJSON("PUT", { rating }));
}
