// Отрисовка списка на странице.
import { countLeft } from "./todos.js";

const list = document.querySelector(".todo-list");
const emptyMessage = document.querySelector(".todo-empty");
const counter = document.querySelector(".todo-count");

function createTodoElement(todo) {
  const item = document.createElement("li");
  item.className = "todo-item";
  item.dataset.id = todo.id;
  if (todo.done) {
    item.classList.add("todo-item--done");
  }

  const label = document.createElement("label");
  label.className = "todo-item__label";

  const checkbox = document.createElement("input");
  checkbox.className = "todo-item__check";
  checkbox.type = "checkbox";
  checkbox.checked = todo.done;

  const text = document.createElement("span");
  text.className = "todo-item__text";
  text.textContent = todo.text;

  // Дата создания (урок 5.9, шаг 9). У дел, добавленных раньше, поля created нет
  const date = document.createElement("span");
  date.className = "todo-item__date";
  if (todo.created) {
    date.textContent = new Date(todo.created).toLocaleDateString("ru-RU");
  }

  label.append(checkbox, text, date);

  const deleteButton = document.createElement("button");
  deleteButton.className = "todo-item__delete";
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Удалить «${todo.text}»`);
  deleteButton.textContent = "×";

  item.append(label, deleteButton);
  return item;
}

export function render(todos) {
  list.replaceChildren();
  for (const todo of todos) {
    list.append(createTodoElement(todo));
  }

  counter.textContent = countLeft(todos);
  emptyMessage.hidden = todos.length > 0;
}
