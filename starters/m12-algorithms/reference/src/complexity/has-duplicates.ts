// Урок 12.4. Есть ли в массиве повторы? Эталон: O(n log n)
// hasDuplicates([3, 1, 4, 1, 5]) → true, hasDuplicates([3, 1, 4]) → false
export function hasDuplicates(items: number[]): boolean {
  // toSorted — отсортированная копия, исходный массив не меняется. Сортировка — O(n log n)
  const sorted = items.toSorted((a, b) => a - b);
  // одинаковые числа теперь рядом: достаточно одного прохода по соседям — O(n)
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return true;
  }
  return false;
}
