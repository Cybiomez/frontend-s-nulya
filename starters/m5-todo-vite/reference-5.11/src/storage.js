// Хранение списка в localStorage.

const STORAGE_KEY = "todos";

export function loadTodos() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (json === null) {
    return [];
  }
  try {
    return JSON.parse(json);
  } catch {
    return [];
  }
}

export function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
