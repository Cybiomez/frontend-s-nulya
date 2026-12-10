// Урок 12.7. Плоский массив — эталон: рекурсия на depth уровней
export function flatten(items: unknown[], depth = Infinity): unknown[] {
  const result: unknown[] = [];
  for (const item of items) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1)); // массив — раскрыть, на уровень меньше
    } else {
      result.push(item);
    }
  }
  return result;
}
