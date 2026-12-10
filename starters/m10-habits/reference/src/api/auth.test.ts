// Сам модуль запросов: подменяем fetch и смотрим, что модуль делает с ответами. Урок 10.2
import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, login } from "./auth.ts";

// Ответ сервера «как настоящий»: Response есть и в браузере, и в Node
function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("login", () => {
  afterEach(() => {
    vi.unstubAllGlobals(); // вернуть настоящий fetch
  });

  it("отправляет логин и пароль на сервер из .env", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ accessToken: "a" }));
    vi.stubGlobal("fetch", fetchMock);

    await login("emilys", "emilyspass");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://dummyjson.com/auth/login");
    expect(JSON.parse(init.body)).toMatchObject({ username: "emilys", password: "emilyspass" });
  });

  it("неверный пароль — ApiError с кодом и текстом сервера", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "Invalid credentials" }, 400)),
    );

    const error = await login("emilys", "wrong").catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 400, message: "Invalid credentials" });
  });

  it("нет сети — ApiError с кодом 0 и понятным текстом", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    await expect(login("emilys", "emilyspass")).rejects.toThrow("Нет связи с сервером");
  });
});
