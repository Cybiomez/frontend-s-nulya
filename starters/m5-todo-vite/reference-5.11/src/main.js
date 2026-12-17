// Точка входа: состояние и обработчики событий.
import { loadTodos, saveTodos } from "./storage.js";
import { addTodo, toggleTodo, removeTodo, clearDone } from "./todos.js";
import { render } from "./render.js";
import "./timer.js";
import "./scroll-top.js";

const form = document.querySelector(".todo-form");
const input = document.querySelector(".todo-form__input");
const list = document.querySelector(".todo-list");
const clearButton = document.querySelector(".todo-clear");
const confirmDialog = document.querySelector(".confirm");

let todos = loadTodos();

// Любое изменение: новый массив → сохранить → нарисовать
function update(newTodos) {
  todos = newTodos;
  saveTodos(todos);
  render(todos);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  update(addTodo(todos, text));
  form.reset();
});

list.addEventListener("change", (event) => {
  const item = event.target.closest(".todo-item");
  if (item) {
    update(toggleTodo(todos, item.dataset.id));
  }
});

list.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".todo-item__delete");
  if (deleteButton) {
    update(removeTodo(todos, deleteButton.closest(".todo-item").dataset.id));
  }
});

// Урок 5.11: «Удалить сделанные» — сначала спросить в окне
clearButton.addEventListener("click", () => {
  confirmDialog.showModal();
});

confirmDialog.querySelector(".confirm__cancel").addEventListener("click", () => {
  confirmDialog.close();
});

confirmDialog.querySelector(".confirm__ok").addEventListener("click", () => {
  update(clearDone(todos));
  confirmDialog.close();
});

render(todos);
