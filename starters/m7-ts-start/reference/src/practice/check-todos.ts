// Проверка todos.ts без браузера: node src/practice/check-todos.ts
import { addTodo, toggleTodo, removeTodo, countLeft } from "./todos.ts";
import type { Todo } from "./todos.ts";

const empty: Todo[] = [];
const one = addTodo(empty, "Пройти урок 7.3");
console.log(one.length === 1 && empty.length === 0);

const id = one[0].id;
const done = toggleTodo(one, id);
console.log(done[0].done === true && one[0].done === false);
console.log(countLeft(done) === 0 && countLeft(one) === 1);
console.log(removeTodo(done, id).length === 0);
