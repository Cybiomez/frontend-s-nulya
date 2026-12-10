// Урок 12.5. Разложить элементы по группам. Эталон: O(n)
// groupBy(["кот", "слон", "ёж", "кит"], (word) => word.length) → Map { 3 → ["кот", "кит"], 4 → ["слон"], 2 → ["ёж"] }
export function groupBy<T, K>(items: T[], keyOf: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();
  for (const item of items) {
    const key = keyOf(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return groups;
  // В настоящем проекте то же делает одна строка: Map.groupBy(items, keyOf)
}
