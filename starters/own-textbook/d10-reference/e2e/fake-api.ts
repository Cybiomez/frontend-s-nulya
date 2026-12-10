// Поддельный API учебника для тестов Playwright — урок 10.Д.
// Отвечает вместо https://alden-mycelium.ru/learn/api/v1: настоящий сервер и настоящий пароль тестам не нужны.
// Данные — из копии src/data, отметки живут в памяти, пока идёт тест
import { readFileSync } from "node:fs";
import type { Page, Route } from "@playwright/test";

const API = "https://alden-mycelium.ru/learn/api/v1";
export const PASSWORD = "test-password"; // пароль поддельного сервера, не настоящий

function readData(path: string): unknown {
  return JSON.parse(readFileSync(new URL(`../src/data/${path}`, import.meta.url), "utf-8"));
}

type Options = {
  failSave?: boolean; // POST progress отвечает 500 — проверить откат галочки
};

export async function fakeApi(page: Page, { failSave = false }: Options = {}) {
  const progress: Record<string, unknown> = {};
  const saved: Record<string, unknown>[] = []; // что сайт отправлял в POST progress — для проверок

  await page.route(`${API}/**`, async (route: Route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname.replace("/learn/api/v1/", "");
    const loggedIn = request.headers()["authorization"] === "Bearer test-token";

    if (path === "login") {
      const { password } = request.postDataJSON();
      return password === PASSWORD
        ? route.fulfill({
            json: { token: "test-token", login: "tester", name: "Тест", expires: 0 },
          })
        : route.fulfill({ status: 401, json: { error: "Неверный логин или пароль" } });
    }
    if (!loggedIn) {
      return route.fulfill({ status: 401, json: { error: "Нужен вход" } });
    }
    if (path === "me") {
      return route.fulfill({ json: { login: "tester", name: "Тест" } });
    }
    if (path === "modules") {
      return route.fulfill({ json: readData("modules.json") });
    }
    if (path.startsWith("lessons/")) {
      try {
        return route.fulfill({ json: readData(`${path}.json`) });
      } catch {
        return route.fulfill({ status: 404, json: { error: "Такого урока нет" } });
      }
    }
    if (path === "progress" && request.method() === "GET") {
      return route.fulfill({ json: progress });
    }
    if (path === "progress" && request.method() === "POST") {
      if (failSave) {
        return route.fulfill({ status: 500, json: { error: "Сервер сломался" } });
      }
      const changes = request.postDataJSON();
      saved.push(changes);
      Object.assign(progress, changes);
      return route.fulfill({ json: { ok: true } });
    }
    if (path === "logout") {
      return route.fulfill({ json: { ok: true } });
    }
    return route.fulfill({ status: 404, json: { error: "Нет такого адреса" } });
  });

  return { saved };
}
