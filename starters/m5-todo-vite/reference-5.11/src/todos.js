// Действия со списком дел. Чистые функции: не трогают страницу и хранилище,
// получают массив и возвращают новый. Поэтому их можно проверить в Node: node check.js

export function addTodo(todos, text) {
  return [...todos, { id: crypto.randomUUID(), text, done: false, created: Date.now() }];
}

export function toggleTodo(todos, id) {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo,
  );
}

export function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

export function countLeft(todos) {
  return todos.filter((todo) => !todo.done).length;
}

// Урок 5.11: убрать все сделанные
export function clearDone(todos) {
  return todos.filter((todo) => !todo.done);
}
