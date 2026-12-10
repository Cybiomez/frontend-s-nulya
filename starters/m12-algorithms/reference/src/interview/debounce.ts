// Урок 12.7. debounce — эталон
export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: A): void => {
    clearTimeout(timer); // прошлый запуск отменяем
    timer = setTimeout(() => fn(...args), ms); // и откладываем заново, уже с новыми аргументами
  };
}
