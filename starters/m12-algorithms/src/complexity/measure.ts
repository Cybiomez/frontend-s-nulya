// Урок 12.4. Сколько миллисекунд работает функция: performance.now() — часы с точностью до долей миллисекунды
export function measure(fn: () => void): number {
  const start = performance.now();
  fn();
  return performance.now() - start;
}
