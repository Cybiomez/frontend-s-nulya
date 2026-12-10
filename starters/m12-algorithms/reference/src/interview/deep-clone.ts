// Урок 12.7. Глубокая копия — эталон: рекурсия плюс Map «оригинал → копия» против циклов
export function deepClone<T>(value: T): T {
  const copies = new Map<object, unknown>(); // что уже скопировали

  function clone(current: unknown): unknown {
    if (typeof current !== "object" || current === null) return current; // примитив — как есть
    if (copies.has(current)) return copies.get(current); // этот объект уже копируем — цикл
    if (current instanceof Date) return new Date(current.getTime());

    if (Array.isArray(current)) {
      const copy: unknown[] = [];
      copies.set(current, copy); // запомнить до спуска внутрь: ссылка на current найдёт копию
      for (const item of current) copy.push(clone(item));
      return copy;
    }

    const copy: Record<string, unknown> = {};
    copies.set(current, copy);
    for (const [key, inner] of Object.entries(current)) copy[key] = clone(inner);
    return copy;
  }

  return clone(value) as T;
  // В настоящем проекте — встроенная функция structuredClone(value)
}
