// Проверка функций из src/todos.js без браузера: node check.js
// Каждая строка должна напечатать true.
import { addTodo, toggleTodo, removeTodo, countLeft, clearDone } from "./src/todos.js";

const empty = [];
const one = addTodo(empty, "Пройти урок 5.10");
console.log(one.length === 1 && empty.length === 0);
console.log(one[0].text === "Пройти урок 5.10" && one[0].done === false);

const id = one[0].id;
const done = toggleTodo(one, id);
console.log(done[0].done === true && one[0].done === false);
console.log(countLeft(done) === 0 && countLeft(one) === 1);

const two = addTodo(done, "Сделать перерыв");
console.log(two[0].id !== two[1].id);
console.log(removeTodo(two, id).length === 1 && two.length === 2);

// Урок 5.11
console.log(clearDone(two).length === 1 && two.length === 2);
