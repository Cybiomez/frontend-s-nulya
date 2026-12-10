// Свой учебник в настоящем браузере, на поддельном API — урок 10.Д, поиск и статистика — 13.Д
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { fakeApi, PASSWORD } from "./fake-api.ts";

async function logIn(page: Page, password: string) {
  await page.getByLabel("Логин").fill("tester");
  await page.getByLabel("Пароль").fill(password);
  await page.getByRole("button", { name: "Войти" }).click();
}

test("вход по прямой ссылке и галочки урока", async ({ page }) => {
  const api = await fakeApi(page);
  await page.goto("/own-textbook/#/lessons/4-3");
  await expect(page).toHaveURL(/#\/login$/);

  await logIn(page, "wrong");
  await expect(page.getByRole("alert")).toHaveText("Неверный логин или пароль");

  await logIn(page, PASSWORD);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CSS Modules и Tailwind");
  await expect(page.getByText("Тест", { exact: true })).toBeVisible(); // имя в шапке

  const boxes = page.locator(".task-list-item input[type=checkbox]");
  await expect(boxes).toHaveCount(4);
  for (const box of await boxes.all()) {
    await box.check();
  }
  await expect(page.getByText("Сохранено на сервере.")).toBeVisible();
  await expect(page.getByText("✓ Урок пройден")).toBeVisible();
  expect(api.saved.at(-1)).toEqual({
    "fsn:4-3.html": [true, true, true, true],
    "fsn:done:4-3.html": true,
  });

  await page.getByRole("link", { name: "Оглавление" }).click();
  await expect(page.getByRole("region", { name: "Мой прогресс" })).toContainText("Продолжить");
  await expect(page.getByRole("region", { name: "Мой прогресс" })).toContainText(
    /основной путь: 1 из/,
  );

  // 13.Д: статистика помнит, что урок пройден сегодня
  await page.getByRole("link", { name: "Статистика" }).click();
  await expect(page.getByText("серия: 1 день подряд")).toBeVisible();
  await expect(page.getByText("сегодня: 1 урок")).toBeVisible();
});

test("поиск по урокам — от главной до урока", async ({ page }) => {
  await fakeApi(page);
  await page.goto("/own-textbook/");
  await logIn(page, PASSWORD);

  await page.getByLabel("Найти урок").fill("ТАИЛВИНД");
  await expect(page.getByRole("status")).toHaveText("Ничего не нашлось");
  await page.getByLabel("Найти урок").fill("tailwind");
  // Та же ссылка есть и в карточке модуля — ищем только в результатах поиска
  const search = page.getByRole("search", { name: "Поиск по урокам" });
  await search.getByRole("link", { name: /4\.3 CSS Modules и Tailwind/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CSS Modules и Tailwind");
});

test("сервер не принял отметку — галочка снимается", async ({ page }) => {
  await fakeApi(page, { failSave: true });
  await page.goto("/own-textbook/#/lessons/4-3");
  await logIn(page, PASSWORD);

  const first = page.locator(".task-list-item input[type=checkbox]").first();
  await first.click();

  await expect(page.getByText(/Отметка отменена/)).toBeVisible();
  await expect(first).not.toBeChecked();
});
