// Урок 12.6. Рекурсия на дереве категорий — эталон
import type { Category } from "./catalog.ts";

export function countCategories(node: Category): number {
  let count = 1; // сама категория
  for (const child of node.children) count += countCategories(child); // плюс всё в каждой подкатегории
  return count;
}

export function maxDepth(node: Category): number {
  let deepest = 0; // у листа детей нет — 0
  for (const child of node.children) deepest = Math.max(deepest, maxDepth(child));
  return 1 + deepest;
}

export function findPath(node: Category, title: string): string[] | null {
  if (node.title === title) return [node.title]; // нашли — путь из одной категории
  for (const child of node.children) {
    const path = findPath(child, title);
    if (path) return [node.title, ...path]; // нашлось где-то внутри — дописываем себя в начало
  }
  return null;
}

export function countCategoriesIterative(node: Category): number {
  const stack: Category[] = [node]; // что ещё осталось посетить
  let count = 0;
  while (stack.length > 0) {
    const current = stack.pop()!;
    count++;
    for (const child of current.children) stack.push(child); // детей — в стек, посетим позже
  }
  return count;
}
