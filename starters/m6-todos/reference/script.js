// Урок 6.7: дела на учебном сервере DummyJSON — загрузить, добавить, отметить, удалить; картинка к списку
const API = "https://dummyjson.com";
const UPLOAD_URL = "https://httpbin.org/post"; // учебный сервер: возвращает то, что получил
const MAX_SIZE = 500 * 1024; // 500 КБ; больше примерно 1 МБ httpbin не примет — ответит 413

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
let todoToDelete = null; // какое дело спрашиваем в окне подтверждения

// Строка состояния; kind — "error", "ok" или ничего
function showStatus(text, kind) {
  statusLine.textContent = text;
  statusLine.className = kind ? `status status--${kind}` : "status";
}

// То же для картинки
function showPhotoStatus(text, kind) {
  photoStatus.textContent = text;
  photoStatus.className = kind ? `upload__status upload__status--${kind}` : "upload__status";
}

// Одно дело — флажок, текст и кнопка «Удалить»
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

// Нарисовать весь список заново из массива todos
function renderTodos() {
  list.replaceChildren(...todos.map(createTodoItem));
}

// Один запрос к DummyJSON: метод, путь и, если есть, данные — они уйдут JSON-ом
async function request(method, path, data) {
  const options = { method, signal: AbortSignal.timeout(8000) };
  if (data) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }
  const response = await fetch(API + path, options);
  if (!response.ok) {
    throw new Error(`Сервер ответил ошибкой ${response.status}`);
  }
  return response.json();
}

// READ — GET: первые шесть дел
async function loadTodos() {
  showStatus("Загрузка…");
  try {
    const data = await request("GET", "/todos?limit=6");
    todos = data.todos;
    renderTodos();
    showStatus("");
  } catch (error) {
    console.error(error);
    showStatus("Не удалось загрузить дела. Обновите страницу.", "error");
  }
}

// CREATE — POST, «ждём сервер»: дело появится, когда сервер ответит
addForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  addButton.disabled = true;
  showStatus("Добавляем…");
  try {
    const created = await request("POST", "/todos/add", {
      todo: addInput.value.trim(),
      completed: false,
      userId: 1,
    });
    // DummyJSON даёт каждому новому делу один и тот же номер 255 — он ничего не сохраняет.
    // Чтобы два новых дела не путались, номер делаем сами. С настоящим сервером так не делают.
    created.id = Date.now();
    todos.unshift(created);
    renderTodos();
    addForm.reset();
    showStatus("Добавлено.", "ok");
  } catch (error) {
    console.error(error);
    showStatus("Не получилось добавить. Попробуйте ещё раз.", "error");
  } finally {
    addButton.disabled = false;
  }
});

// UPDATE — PATCH, «сразу на экране»: флажок уже переключился, при ошибке возвращаем как было
list.addEventListener("change", async (event) => {
  const checkbox = event.target;
  const id = Number(checkbox.closest(".todo").dataset.id);
  const todo = todos.find((item) => item.id === id);
  todo.completed = checkbox.checked;
  try {
    await request("PATCH", `/todos/${todo.id}`, { completed: todo.completed });
  } catch (error) {
    console.error(error);
    todo.completed = !todo.completed; // откат: и в данных, и на экране
    checkbox.checked = todo.completed;
    showStatus(`Не сохранилось: «${todo.todo}». Отметка вернулась как была.`, "error");
  }
});

// DELETE — сначала спросить, потом «ждём сервер»
list.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".todo__remove");
  if (!removeButton) {
    return;
  }
  const id = Number(removeButton.closest(".todo").dataset.id);
  todoToDelete = todos.find((item) => item.id === id);
  confirmText.textContent = `«${todoToDelete.todo}» исчезнет из списка.`;
  confirmDialog.showModal();
});

cancelButton.addEventListener("click", () => {
  confirmDialog.close();
});

okButton.addEventListener("click", async () => {
  okButton.disabled = true;
  okButton.textContent = "Удаляем…";
  try {
    await request("DELETE", `/todos/${todoToDelete.id}`);
    todos = todos.filter((item) => item !== todoToDelete);
    renderTodos();
    showStatus("Удалено.", "ok");
  } catch (error) {
    console.error(error);
    showStatus(`Не удалось удалить «${todoToDelete.todo}». Попробуйте ещё раз.`, "error");
  } finally {
    okButton.disabled = false;
    okButton.textContent = "Удалить";
    confirmDialog.close();
  }
});

// Файл: проверить тип и размер, показать превью
photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  URL.revokeObjectURL(preview.src); // прежнее превью больше не нужно — освободить память
  preview.hidden = true;
  showPhotoStatus("");
  if (!file) {
    return;
  }
  if (file.type !== "image/png" && file.type !== "image/jpeg") {
    photoInput.value = "";
    showPhotoStatus(`«${file.name}» — не PNG и не JPEG.`, "error");
    return;
  }
  if (file.size > MAX_SIZE) {
    photoInput.value = "";
    showPhotoStatus(`«${file.name}» весит ${Math.round(file.size / 1024)} КБ, а можно не больше 500.`, "error");
    return;
  }
  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  showPhotoStatus(`${file.name}, ${Math.round(file.size / 1024)} КБ`);
});

// Файл: отправить FormData — без Content-Type, его поставит браузер
photoForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const file = photoInput.files[0];
  if (!file) {
    showPhotoStatus("Сначала выберите картинку.", "error");
    return;
  }
  const formData = new FormData();
  formData.append("photo", file);

  photoButton.disabled = true;
  showPhotoStatus("Отправляем…");
  try {
    const response = await fetch(UPLOAD_URL, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      throw new Error(`Сервер ответил ошибкой ${response.status}`);
    }
    const result = await response.json();
    // httpbin возвращает файл целиком строкой "data:image/png;base64,…" — берём из неё тип
    const received = result.files.photo;
    const type = received.slice("data:".length, received.indexOf(";"));
    showPhotoStatus(`Готово: сервер получил поле photo, в нём ${type}.`, "ok");
  } catch (error) {
    console.error(error);
    showPhotoStatus("Не получилось отправить. Попробуйте ещё раз.", "error");
  } finally {
    photoButton.disabled = false;
  }
});

loadTodos();
