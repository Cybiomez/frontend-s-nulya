// Вход через DummyJSON — все запросы трекера в одном файле. Как в песочнице урока 9.4
import { useAuth } from "../store/auth.ts";
import type { LoginResponse, Tokens, User } from "../types.ts";

// Адрес сервера — из .env, урок 10.5. Другой сервер — другая строка в .env, код не меняется
const API = import.meta.env.VITE_API_URL;

// Ошибка с кодом ответа: 400 — неверный пароль, 401 — токен не действует
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API}/${path}`, init);
  } catch {
    throw new ApiError("Нет связи с сервером. Проверьте интернет.", 0);
  }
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

function postJSON(body: unknown): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

const EXPIRES_IN_MINS = 30; // срок токена доступа. Поставьте 1, чтобы проверить обновление

export function login(username: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>(
    "auth/login",
    postJSON({ username, password, expiresInMins: EXPIRES_IN_MINS }),
  );
}

function refreshTokens(refreshToken: string): Promise<Tokens> {
  return request<Tokens>(
    "auth/refresh",
    postJSON({ refreshToken, expiresInMins: EXPIRES_IN_MINS }),
  );
}

// Запрос с токеном. 401 — один раз обновить токены и повторить, не вышло — выйти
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
    // Сервер отказал в обновлении (4xx) — вход потерян, выходим. Нет связи или сбой сервера — не выходим
    if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
      useAuth.getState().logout();
    }
    throw error;
  }
}

export function getMe(): Promise<User> {
  return authRequest<User>("auth/me");
}
