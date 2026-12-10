// Свой хук: как useState, только значение переживает перезагрузку — лежит в localStorage
import { useEffect, useState } from "react";

// Прочитать JSON и проверить. Ключа нет, мусор, старый формат — null
function read<T>(key: string, isValid: (value: unknown) => value is T): T | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    return isValid(value) ? value : null;
  } catch {
    return null;
  }
}

// key — ключ в localStorage, initial — значение, если сохранённого нет или оно испорчено,
// isValid — проверка прочитанного
export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
) {
  // Функция вместо значения: localStorage читается один раз, при первой отрисовке, а не при каждой
  const [value, setValue] = useState<T>(() => read(key, isValid) ?? initial);

  // Значение поменялось — записать. Синхронизация с внешней системой — работа эффекта
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
