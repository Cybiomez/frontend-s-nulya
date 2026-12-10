// Урок 12.7. throttle — «не чаще, чем раз в ms».
// Первый вызов срабатывает сразу. Следующие ms миллисекунд вызовы пропускаются.
// Прошло ms — следующий вызов снова срабатывает сразу. Так ограничивают обработчик scroll или resize.
export function throttle<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  return (...args: A): void => {
    throw new Error("Не решено: напишите throttle — урок 12.7");
  };
}
