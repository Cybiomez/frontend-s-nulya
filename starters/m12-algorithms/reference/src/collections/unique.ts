// Урок 12.5. Убрать повторы, сохранив порядок. Эталон: O(n)
// unique(["js", "css", "js", "html", "css"]) → ["js", "css", "html"]
export function unique<T>(items: T[]): T[] {
  // Set хранит каждое значение один раз и помнит порядок добавления
  return [...new Set(items)];
}
