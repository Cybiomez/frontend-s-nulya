// Всё общение с DummyJSON — в одном файле. Компоненты не знают адресов и заголовков
import { useAuth } from "./store/auth.ts";
import type { LoginResponse, Recipe, RecipeList, Tokens, User } from "./types.ts";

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

// ---------- Вход: урок 9.4 ----------

// expiresInMins — сколько минут живёт токен доступа. Поставьте 1, чтобы увидеть обновление токена
export function login(username: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>(
    "auth/login",
    sendJSON("POST", { username, password, expiresInMins: 30 }),
  );
}

function refreshTokens(refreshToken: string): Promise<Tokens> {
  return request<Tokens>("auth/refresh", sendJSON("POST", { refreshToken, expiresInMins: 30 }));
}

// Запрос от имени вошедшего: токен в заголовке. Ответ 401 — токен истёк: один раз обновляем
// пару токенов и повторяем запрос. Не вышло — выходим: пусть войдут заново
async function authRequest<T>(path: string): Promise<T> {
  const { accessToken, refreshToken } = useAuth.getState();
  const withToken = (token: string | null) => ({ headers: { Authorization: `Bearer ${token}` } });
  try {
    return await request<T>(path, withToken(accessToken));
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !refreshToken) {
      throw error;
    }
  }
  try {
    const tokens = await refreshTokens(refreshToken);
    useAuth.getState().setTokens(tokens);
    return await request<T>(path, withToken(tokens.accessToken));
  } catch (error) {
    // Сервер отказал в обновлении (4xx) — вход потерян, выходим.
    // Нет связи (TypeError) или сбой на сервере (5xx) — не выходим: токены ещё могут быть верными
    if (error instanceof ApiError && error.status < 500) {
      useAuth.getState().logout();
    }
    throw error;
  }
}

export function getMe(): Promise<User> {
  return authRequest<User>("auth/me");
}
