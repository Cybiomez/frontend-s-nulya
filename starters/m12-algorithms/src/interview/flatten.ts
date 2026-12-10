// Урок 12.7. Сделать массив плоским — как встроенный arr.flat(depth), но своими руками.
// depth — на сколько уровней раскрывать вложенность, по умолчанию — до конца.
// flatten([1, [2, [3, [4]]]]) → [1, 2, 3, 4]
// flatten([1, [2, [3, [4]]]], 1) → [1, 2, [3, [4]]]
export function flatten(items: unknown[], depth = Infinity): unknown[] {
  throw new Error("Не решено: напишите flatten — урок 12.7");
}
