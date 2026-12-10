// Урок 12.7. throttle — эталон
export function throttle<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let waiting = false; // идёт ли сейчас пауза после запуска
  return (...args: A): void => {
    if (waiting) return;
    fn(...args);
    waiting = true;
    setTimeout(() => {
      waiting = false;
    }, ms);
  };
}
