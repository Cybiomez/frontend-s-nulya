// localStorage с типами: все ключи сайта перечислены здесь, а прочитанное проверяется
// Опечатка в имени ключа — ошибка в редакторе, а не тихий null в браузере

// `fsn:${string}` — любая строка, которая начинается с "fsn:": отметки, как на официальном сайте
// "my:done-log" — урок 13.Д: в какой день урок отмечен пройденным, для статистики
export type StorageKey =
  "my:token" | "my:name" | "my:last" | "my:done-log" | "theme" | `fsn:${string}`;

export function readText(key: StorageKey): string | null {
  return localStorage.getItem(key);
}

export function writeText(key: StorageKey, value: string): void {
  localStorage.setItem(key, value);
}

export function remove(key: StorageKey): void {
  localStorage.removeItem(key);
}

// Прочитать JSON и проверить. В хранилище может лежать что угодно — тогда null
export function readJSON<T>(key: StorageKey, isValid: (value: unknown) => value is T): T | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    return isValid(value) ? value : null;
  } catch {
    return null;
  }
}

export function writeJSON(key: StorageKey, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Ключи отметок — "fsn:…"
export function isProgressKey(key: string): key is `fsn:${string}` {
  return key.startsWith("fsn:");
}

export function progressKeys(): `fsn:${string}`[] {
  return Object.keys(localStorage).filter(isProgressKey);
}
