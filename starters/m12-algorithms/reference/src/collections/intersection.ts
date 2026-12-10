// Урок 12.5. Элементы первого списка, которые есть и во втором. Эталон: O(n + m)
// intersection([1, 2, 3, 4], [4, 2, 6]) → [2, 4]
export function intersection<T>(a: T[], b: T[]): T[] {
  const inB = new Set(b); // O(m) — один раз
  return a.filter((item) => inB.has(item)); // has — O(1), всего O(n)
}
