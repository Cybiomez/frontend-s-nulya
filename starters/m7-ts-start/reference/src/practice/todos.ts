// Урок 7.3, задание: функции списка дел из урока 5.10 — с типами
export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

export function addTodo(todos: Todo[], text: string): Todo[] {
  return [...todos, { id: crypto.randomUUID(), text, done: false }];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

export function countLeft(todos: Todo[]): number {
  return todos.filter((todo) => !todo.done).length;
}
