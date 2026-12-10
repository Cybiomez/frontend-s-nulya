// Главный сценарий «Заметок» в браузере — урок 11.5:
// ошибка проверки → создание → правка → после перезагрузки на месте → удаление
// getByRole ищет только видимое: Next.js держит прошлые страницы скрытыми, чтобы вернуться назад мгновенно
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
