// Главный сценарий «Заметок» в браузере — урок 11.5:
// ошибка проверки → создание → правка → после перезагрузки на месте → удаление
// getByRole ищет только видимое: Next.js держит прошлые страницы скрытыми, чтобы вернуться назад мгновенно
import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("заметку можно создать, изменить и удалить", async ({ page }) => {
  // Уникальный заголовок: база между прогонами сохраняется
  const title = `Купить хлеб ${Date.now()}`;

  await page.goto("/");
  await page.getByRole("link", { name: "Новая заметка" }).click();
  await expect(page.getByRole("heading", { name: "Новая заметка" })).toBeVisible();

  // Пустой заголовок — сервер отвечает ошибкой, заметка не создаётся
  await page.getByRole("button", { name: "Создать" }).click();
  await expect(page.getByText("Введите заголовок")).toBeVisible();

  await page.getByRole("textbox", { name: "Заголовок" }).fill(title);
  await page.getByRole("textbox", { name: "Текст" }).fill("Чёрный, половинку");
  await page.getByRole("button", { name: "Создать" }).click();

  // После создания — страница заметки по её адресу
  await expect(page).toHaveURL(/\/notes\/\d+$/);
  await expect(page.getByRole("heading", { name: title })).toBeVisible();

  await page.getByRole("link", { name: "Редактировать" }).click();
  await page.getByRole("textbox", { name: "Текст" }).fill("Белый, целый");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByText("Белый, целый")).toBeVisible();

  // Перезагрузка: данные из базы, а не из памяти страницы
  await page.reload();
  await expect(page.getByText("Белый, целый")).toBeVisible();

  await page.getByRole("link", { name: "Заметки", exact: true }).click();
  await expect(page.getByRole("link", { name: title })).toBeVisible();
  await page.getByRole("button", { name: `Удалить «${title}»` }).click();
  await expect(page.getByRole("link", { name: title })).toBeHidden();

  await page.reload();
  await expect(page.getByRole("link", { name: title })).toBeHidden();
});

// Модуль 13: теги, поиск по-русски и скачивание в Markdown — урок 13.6
test("теги, поиск и скачивание в Markdown", async ({ page }) => {
  const stamp = Date.now();
  const title = `Чёрный хлеб ${stamp}`;

  await page.goto("/notes/new");
  await page.getByRole("textbox", { name: "Заголовок" }).fill(title);
  await page.getByRole("textbox", { name: "Теги" }).fill("#Дом, магазин магазин");
  await page.getByRole("button", { name: "Создать" }).click();
  await expect(page).toHaveURL(/\/notes\/\d+$/);
  await expect(page.getByRole("link", { name: "#дом", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "#магазин", exact: true })).toBeVisible();

  // Скачивание: Playwright ловит файл и даёт его прочитать
  const downloading = page.waitForEvent("download");
  await page.getByRole("link", { name: "Скачать .md" }).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toBe(`${title}.md`);
  const markdown = await readFile(await download.path(), "utf-8");
  expect(markdown).toContain('tags: ["дом", "магазин"]');
  expect(markdown).toContain(`# ${title}`);

  // Поиск: заглавными и через «е» — всё равно находит
  await page.getByRole("link", { name: "Заметки", exact: true }).click();
  await page.getByRole("searchbox", { name: "Поиск по заметкам" }).fill(`ЧЕРНЫЙ ${stamp}`);
  await page.getByRole("button", { name: "Найти" }).click();
  await expect(page).toHaveURL(/\?q=/);
  await expect(page.getByText("Найдено: 1 заметка")).toBeVisible();
  await expect(page.getByRole("link", { name: title })).toBeVisible();

  // Тег у заметки в списке → все заметки с этим тегом
  await page.getByRole("link", { name: "#магазин", exact: true }).click();
  await expect(page).toHaveURL(/tag=/);
  await expect(page.getByRole("link", { name: title })).toBeVisible();

  // Убираем за собой: база e2e.db живёт между прогонами
  await page.getByRole("button", { name: `Удалить «${title}»` }).click();
  await expect(page.getByRole("link", { name: title })).toBeHidden();
});
