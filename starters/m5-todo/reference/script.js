// Список дел — урок 5.9. Эталон.

const STORAGE_KEY = "todos";

const form = document.querySelector(".todo-form");
const input = document.querySelector(".todo-form__input");
const list = document.querySelector(".todo-list");
const emptyMessage = document.querySelector(".todo-empty");
const counter = document.querySelector(".todo-count");

// ===== Хранение =====

function loadTodos() {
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

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

let todos = loadTodos();

// ===== Отрисовка =====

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

  // Дата создания (шаг 9). У дел, добавленных раньше, поля created нет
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

function render() {
  list.replaceChildren();
  for (const todo of todos) {
    list.append(createTodoElement(todo));
  }

  counter.textContent = todos.filter((todo) => !todo.done).length;
  emptyMessage.hidden = todos.length > 0;
}

// ===== Действия =====

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  todos = [...todos, { id: crypto.randomUUID(), text, done: false, created: Date.now() }];
  saveTodos();
  render();
  form.reset();
});

// Отметить: событие change у флажка всплывает до списка
list.addEventListener("change", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) {
    return;
  }

  const id = item.dataset.id;
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo,
  );
  saveTodos();
  render();
});

// Удалить: щелчок по кнопке «×»
list.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".todo-item__delete");
  if (!deleteButton) {
    return;
  }

  const id = deleteButton.closest(".todo-item").dataset.id;
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  render();
});

render();
