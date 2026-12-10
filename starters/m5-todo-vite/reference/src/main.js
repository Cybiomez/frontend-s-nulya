// Точка входа: состояние и обработчики событий.
import { loadTodos, saveTodos } from "./storage.js";
import { addTodo, toggleTodo, removeTodo } from "./todos.js";
import { render } from "./render.js";

const form = document.querySelector(".todo-form");
const input = document.querySelector(".todo-form__input");
const list = document.querySelector(".todo-list");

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

render(todos);
