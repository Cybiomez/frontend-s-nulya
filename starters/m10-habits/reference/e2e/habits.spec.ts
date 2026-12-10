// Сценарий в настоящем браузере — урок 10.3: вход → новая привычка → отметка за сегодня
import { expect, test } from "@playwright/test";

// Ответы «сервера входа». Настоящий DummyJSON тесту не нужен — урок 10.3, шаг 6
const emily = {
  id: 1,
  username: "emilys",
  firstName: "Emily",
  lastName: "Johnson",
  image: "",
  accessToken: "test-access",
  refreshToken: "test-refresh",
};

test.beforeEach(async ({ page }) => {
  // Запросы к DummyJSON не уходят в интернет: отвечает сам тест
  await page.route("https://dummyjson.com/auth/login", (route) => route.fulfill({ json: emily }));
  await page.route("https://dummyjson.com/auth/me", (route) => route.fulfill({ json: emily }));
  // «Сегодня» — всегда четверг, 3 декабря 2026: тест не зависит от того, когда его запустили
  await page.clock.setFixedTime(new Date("2026-12-03T12:00:00+03:00"));
});

test("вход, новая привычка и отметка за сегодня", async ({ page }) => {
  await page.goto("/habits/");
  await expect(page).toHaveURL(/#\/login$/); // без входа — на вход

  await page.getByLabel("Логин").fill("emilys");
  await page.getByLabel("Пароль").fill("emilyspass");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page.getByText("Emily", { exact: true })).toBeVisible(); // имя в шапке — вход удался

  await page.getByRole("textbox", { name: "Новая привычка" }).fill("Зарядка");
  await page.getByRole("button", { name: "Добавить" }).click();

  const today = page.getByRole("button", { name: "Зарядка, чт 3 дек." });
  await today.click();
  await expect(today).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("🔥 1 день")).toBeVisible();

  await page.getByRole("link", { name: "Статистика" }).click();
  await expect(page.getByRole("row", { name: /Зарядка/ })).toContainText("1 из 4");
});
