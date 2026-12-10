// API учебника — всё общение с сервером в одном файле. Описание API: docs/api.md в репозитории учебника.
// Модуль не трогает страницу: только запросы, токен и ошибки. В 7.Д он получит типы, в 8.Д переедет в React.

// Адрес API — в одном месте. Для проверки на своём сервере достаточно поменять эту строку
const API_BASE = "https://alden-mycelium.ru/learn/api/v1";
const TOKEN_KEY = "my:token";
const TIMEOUT = 10000; // миллисекунд

// ---------- Токен ----------
// Хранится только в этом браузере. В коде и в репозитории его нет и быть не должно

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Что делать, когда сервер ответил 401 «войдите заново». Задаёт main.js
let unauthorizedHandler = () => {};

export function onUnauthorized(handler) {
  unauthorizedHandler = handler;
}

// ---------- Ошибки ----------

// Ошибка с кодом ответа: error.status — 401, 404, 500… или 0, если до сервера не достучались
function apiError(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// «Нет связи»: сервер не ответил, не дождались или вместо него ответил прокси (502, 504)
export function isOffline(error) {
  return error.status === 0 || error.status === 502 || error.status === 504;
}

// ---------- Запрос ----------

// Один запрос к API: адрес, токен, JSON, таймаут, понятные ошибки
async function request(path, { method = "GET", body } = {}) {
  const headers = {};
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  let response;
  try {
    response = await fetch(`${API_BASE}/${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT),
    });
  } catch {
    // TypeError (нет сети, сервер выключен, CORS) или TimeoutError — ответа нет совсем
    throw apiError("Нет связи с сервером учебника", 0);
  }

  // Ответ есть — читаем JSON. У ошибок сервер присылает {"error": "текст на русском"}
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && path !== "login") {
      clearToken();
      unauthorizedHandler();
    }
    const message = data && data.error ? data.error : `Ошибка сервера: ${response.status}`;
    throw apiError(message, response.status);
  }
  return data;
}

// ---------- Методы API ----------

// Вход: { token, login, name, expires }. Токен сохраняем сразу
export async function login(loginName, password) {
  const data = await request("login", { method: "POST", body: { login: loginName, password } });
  setToken(data.token);
  return data;
}

// Выход: токен перестаёт действовать на сервере. Даже если сервер недоступен, у себя его забываем
export async function logout() {
  try {
    await request("logout", { method: "POST", body: {} });
  } finally {
    clearToken();
  }
}

export function getMe() {
  return request("me");
}

export function getModules() {
  return request("modules");
}

export function getLesson(id) {
  return request(`lessons/${encodeURIComponent(id)}`);
}

export function getProgress() {
  return request("progress");
}

// changes — только изменившиеся ключи: { "fsn:4-3.html": [true, false], "fsn:done:4-3.html": false }
export function saveProgress(changes) {
  return request("progress", { method: "POST", body: changes });
}
