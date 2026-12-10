// Урок 12.7. Бинарный поиск — эталон: O(log n)
export function binarySearch(sorted: number[], target: number): number {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const value = sorted[middle]; // читаем элемент один раз
    if (value === target) return middle;
    // искомое правее середины — отбрасываем левую половину, иначе правую
    if (value < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}
