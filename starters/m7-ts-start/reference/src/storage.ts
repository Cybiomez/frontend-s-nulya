// Недавние города — в localStorage. Страницу не трогает
import { isPlace } from "./types.ts";
import type { Place } from "./types.ts";

const RECENT_KEY = "ts-start:recent";
const RECENT_MAX = 5;

// В хранилище может лежать что угодно: старый формат, чужой ключ, мусор. Поэтому — проверка
export function loadRecent(): Place[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter(isPlace) : [];
  } catch {
    return [];
  }
}

export function saveRecent(recent: Place[]): void {
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}

// Новый массив: город — первым, без повторов, не больше пяти
export function addRecent(recent: Place[], place: Place): Place[] {
  const others = recent.filter((item) => item.id !== place.id);
  return [place, ...others].slice(0, RECENT_MAX);
}
