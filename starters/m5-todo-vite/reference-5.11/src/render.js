// Отрисовка списка на странице.
import { countLeft } from "./todos.js";

const list = document.querySelector(".todo-list");
const emptyMessage = document.querySelector(".todo-empty");
const counter = document.querySelector(".todo-count");
const clearButton = document.querySelector(".todo-clear");
const template = document.querySelector("#todo-template");

// Урок 5.11: дело — копия шаблона из index.html, остаётся вписать данные
function createTodoElement(todo) {
  const item = template.content.firstElementChild.cloneNode(true);
  item.dataset.id = todo.id;
  item.classList.toggle("todo-item--done", todo.done);

  item.querySelector(".todo-item__check").checked = todo.done;
  item.querySelector(".todo-item__text").textContent = todo.text;
  if (todo.created) {
    item.querySelector(".todo-item__date").textContent = new Date(todo.created).toLocaleDateString("ru-RU");
  }
  item.querySelector(".todo-item__delete").setAttribute("aria-label", `Удалить «${todo.text}»`);

  return item;
}

export function render(todos) {
  list.replaceChildren();
  for (const todo of todos) {
    list.append(createTodoElement(todo));
  }

  counter.textContent = countLeft(todos);
  emptyMessage.hidden = todos.length > 0;
  clearButton.hidden = !todos.some((todo) => todo.done);
}
