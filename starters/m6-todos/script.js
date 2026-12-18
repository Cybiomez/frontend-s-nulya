// Урок 6.7: дела на учебном сервере DummyJSON — загрузить, добавить, отметить, удалить; картинка к списку
const API = "https://dummyjson.com";

const addForm = document.querySelector(".add");
const addInput = document.querySelector(".add__input");
const addButton = addForm.querySelector(".button");
const statusLine = document.querySelector(".status");
const list = document.querySelector(".todos");

const confirmDialog = document.querySelector(".confirm");
const confirmText = confirmDialog.querySelector(".confirm__text");
const cancelButton = confirmDialog.querySelector(".confirm__cancel");
const okButton = confirmDialog.querySelector(".confirm__ok");

const photoForm = document.querySelector(".upload__form");
const photoInput = document.querySelector(".upload__input");
const photoButton = photoForm.querySelector(".button");
const preview = document.querySelector(".upload__preview");
const photoStatus = document.querySelector(".upload__status");

let todos = []; // дела на экране: { id, todo, completed, userId }

// Готово: строка состояния; kind — "error", "ok" или ничего
function showStatus(text, kind) {
  statusLine.textContent = text;
  statusLine.className = kind ? `status status--${kind}` : "status";
}

// Готово: то же для картинки
function showPhotoStatus(text, kind) {
  photoStatus.textContent = text;
  photoStatus.className = kind ? `upload__status upload__status--${kind}` : "upload__status";
}

// Готово: одно дело — флажок, текст и кнопка «Удалить»
function createTodoItem(todo) {
  const item = document.createElement("li");
  item.className = "todo";
  item.dataset.id = todo.id;

  const label = document.createElement("label");
  label.className = "todo__label";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo__check";
  checkbox.checked = todo.completed;
  const text = document.createElement("span");
  text.className = "todo__text";
  text.textContent = todo.todo;
  label.append(checkbox, text);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "todo__remove";
  remove.textContent = "Удалить";
  remove.setAttribute("aria-label", `Удалить «${todo.todo}»`);

  item.append(label, remove);
  return item;
}

// Готово: нарисовать весь список заново из массива todos
function renderTodos() {
  list.replaceChildren(...todos.map(createTodoItem));
}

// Ваш код — ниже
