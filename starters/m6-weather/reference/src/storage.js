// Избранное и последний город — в localStorage, как список дел в уроке 5.9
const FAVORITES_KEY = "weather:favorites";
const LAST_KEY = "weather:last";

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

export function loadFavorites() {
  return read(FAVORITES_KEY, []);
}

export function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(favorites, id) {
  return favorites.some((place) => place.id === id);
}

// Новый массив: город добавлен, а если уже был — убран
export function toggleFavorite(favorites, place) {
  if (isFavorite(favorites, place.id)) {
    return favorites.filter((item) => item.id !== place.id);
  }
  return [...favorites, place];
}

export function loadLast() {
  return read(LAST_KEY, null);
}

export function saveLast(place) {
  localStorage.setItem(LAST_KEY, JSON.stringify(place));
}
