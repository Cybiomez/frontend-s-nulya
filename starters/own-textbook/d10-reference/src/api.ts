// API учебника — всё общение с сервером в одном файле. Описание API: docs/api.md в репозитории учебника.
// Модуль не трогает страницу: только запросы, токен и ошибки. В 8.Д он переедет в React без изменений
import { readText, remove, writeText } from "./storage.ts";
import { isObject } from "./types.ts";
import type { Lesson, LoginResponse, Me, Module, OkResponse, Progress } from "./types.ts";

// Адрес API — в .env (урок 10.Д, как в 10.5). Для проверки на своём сервере — другая строка в .env.local
const API_BASE = import.meta.env.VITE_API_BASE;
const TIMEOUT = 10000; // миллисекунд

// ---------- Токен ----------
// Хранится только в этом браузере. В коде и в репозитории его нет и быть не должно

export function getToken(): string | null {
  return readText("my:token");
}

export function clearToken(): void {
  remove("my:token");
}

// Что делать, когда сервер ответил 401 «войдите заново». Задаёт main.ts
let unauthorizedHandler: () => void = () => {};

export function onUnauthorized(handler: () => void): void {
  unauthorizedHandler = handler;
}

// ---------- Ошибки ----------

// Ошибка API: status — код ответа (401, 404…) или 0, если до сервера не достучались
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// «Нет связи»: сервер не ответил, не дождались или вместо него ответил прокси (502, 504)
export function isOffline(error: unknown): boolean {
  return error instanceof ApiError && [0, 502, 504].includes(error.status);
}

export function isUnauthorized(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401;
}

// ---------- Запрос ----------

type RequestOptions = {
  method?: "GET" | "POST";
  body?: unknown;
};

// Один запрос к API: адрес, токен, JSON, таймаут, понятные ошибки.
// T — тип ответа: его называет тот, кто вызывает, — request<Module[]>("modules")
async function request<T>(path: string, { method = "GET", body }: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}/${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT),
    });
  } catch {
    // TypeError (нет сети, сервер выключен, CORS) или TimeoutError — ответа нет совсем
    throw new ApiError("Нет связи с сервером учебника", 0);
  }

  // Ответ есть — читаем JSON. У ошибок сервер присылает {"error": "текст на русском"}
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && path !== "login") {
      clearToken();
      unauthorizedHandler();
    }
    const message =
      isObject(data) && typeof data.error === "string"
        ? data.error
        : `Ошибка сервера: ${response.status}`;
    throw new ApiError(message, response.status);
  }
  // Свой API: формат описан в docs/api.md и в версии v1 не меняется.
  // Поэтому здесь обещание («ответ — T»), а не проверка. Ответы чужих API проверяют — урок 7.4
  return data as T;
}

// ---------- Методы API ----------

// Вход: { token, login, name, expires }. Токен сохраняем сразу
export async function login(loginName: string, password: string): Promise<LoginResponse> {
  const data = await request<LoginResponse>("login", {
    method: "POST",
    body: { login: loginName, password },
  });
  writeText("my:token", data.token);
  return data;
}

// Выход: токен перестаёт действовать на сервере. Даже если сервер недоступен, у себя его забываем
export async function logout(): Promise<void> {
  try {
    await request<OkResponse>("logout", { method: "POST", body: {} });
  } finally {
    clearToken();
  }
}

export function getMe(): Promise<Me> {
  return request<Me>("me");
}

export function getModules(): Promise<Module[]> {
  return request<Module[]>("modules");
}

export function getLesson(id: string): Promise<Lesson> {
  return request<Lesson>(`lessons/${encodeURIComponent(id)}`);
}

export function getProgress(): Promise<Progress> {
  return request<Progress>("progress");
}

// changes — только изменившиеся ключи: { "fsn:4-3.html": [true, false], "fsn:done:4-3.html": false }
export function saveProgress(changes: Progress): Promise<OkResponse> {
  return request<OkResponse>("progress", { method: "POST", body: changes });
}
