// Избранное и последний город — в localStorage. Страницу не трогает
import { isPlace } from "./types.ts";
import type { Place } from "./types.ts";

const FAVORITES_KEY = "weather:favorites";
const LAST_KEY = "weather:last";

// Прочитать JSON из хранилища. Что там лежит — неизвестно: старый формат, чужой ключ, мусор
function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

export function loadFavorites(): Place[] {
  const saved = read(FAVORITES_KEY);
  return Array.isArray(saved) ? saved.filter(isPlace) : [];
}

export function saveFavorites(favorites: Place[]): void {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(favorites: Place[], id: number): boolean {
  return favorites.some((place) => place.id === id);
}

// Новый массив: город добавлен, а если уже был — убран
export function toggleFavorite(favorites: Place[], place: Place): Place[] {
  if (isFavorite(favorites, place.id)) {
    return favorites.filter((item) => item.id !== place.id);
  }
  return [...favorites, place];
}

export function loadLast(): Place | null {
  const saved = read(LAST_KEY);
  return isPlace(saved) ? saved : null;
}

export function saveLast(place: Place): void {
  localStorage.setItem(LAST_KEY, JSON.stringify(place));
}
