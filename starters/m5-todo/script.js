// Список дел — урок 5.9.
// Ваш код — выше и ниже готовой функции.

// Создаёт элемент одного дела: <li> с флажком, текстом и кнопкой «×».
// todo — объект { id, text, done }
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

  label.append(checkbox, text);

  const deleteButton = document.createElement("button");
  deleteButton.className = "todo-item__delete";
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Удалить «${todo.text}»`);
  deleteButton.textContent = "×";

  item.append(label, deleteButton);
  return item;
}
