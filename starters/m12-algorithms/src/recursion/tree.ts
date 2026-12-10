// Урок 12.6. Рекурсия на дереве категорий — образец данных в catalog.ts
import type { Category } from "./catalog.ts";

// Сколько всего категорий в дереве, вместе с самой первой.
// Для catalog → 11
export function countCategories(node: Category): number {
  throw new Error("Не решено: напишите countCategories — урок 12.6");
}

// Глубина дерева: сколько категорий на самом длинном пути сверху вниз. Одна категория без детей → 1.
// Для catalog → 4 (Каталог → Электроника → Ноутбуки → Игровые)
export function maxDepth(node: Category): number {
  throw new Error("Не решено: напишите maxDepth — урок 12.6");
}

// «Хлебные крошки»: путь от корня до категории с таким названием. Нет такой — null.
// findPath(catalog, "Ноутбуки") → ["Каталог", "Электроника", "Ноутбуки"]
export function findPath(node: Category, title: string): string[] | null {
  throw new Error("Не решено: напишите findPath — урок 12.6");
}

// То же, что countCategories, но без рекурсии: свой стек вместо стека вызовов.
// Должна справиться с цепочкой глубиной 100 000, на которой рекурсия падает.
export function countCategoriesIterative(node: Category): number {
  throw new Error("Не решено: напишите countCategoriesIterative — урок 12.6");
}
