// Урок 6.5: своя проверка формы и отправка на сервер.
// В index.html у формы атрибут novalidate: встроенные подсказки браузера выключены,
// а правила (required, minlength, pattern, type="email") работают — их читает этот скрипт.
const form = document.querySelector(".signup");
const fields = [...form.querySelectorAll(".field__input")];
const password = document.querySelector("#password");
const password2 = document.querySelector("#password2");
const button = form.querySelector(".button");
const formStatus = document.querySelector(".form-status");

const SIGNUP_URL = "https://dummyjson.com/users/add";

// Текст ошибки для поля — по тому, какое правило нарушено
function errorMessage(input) {
  const validity = input.validity;
  if (validity.valueMissing) {
    return input.type === "checkbox" ? "Без согласия с правилами зарегистрироваться нельзя" : "Заполните это поле";
  }
  if (validity.typeMismatch) {
    return "Нужен адрес почты вида name@example.com";
  }
  if (validity.tooShort) {
    return `Не короче ${input.minLength} символов, сейчас ${input.value.length}`;
  }
  if (validity.patternMismatch) {
    return "Только строчные латинские буквы, цифры и _, от 3 до 20 символов";
  }
  if (validity.customError) {
    return input.validationMessage; // текст, который мы сами задали через setCustomValidity
  }
  return "";
}

// Показать или убрать ошибку под полем
function showError(input) {
  const message = errorMessage(input);
  document.querySelector(`#${input.id}-error`).textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

// Правило, которого нет в HTML: пароли должны совпадать
function checkPasswords() {
  const mismatch = password2.value !== "" && password2.value !== password.value;
  password2.setCustomValidity(mismatch ? "Пароли не совпадают" : "");
}

function showFormStatus(text, kind) {
  formStatus.textContent = text;
  formStatus.className = kind ? `form-status form-status--${kind}` : "form-status";
}

// Не ругаться, пока человек печатает в первый раз: ошибку показываем, когда он ушёл из поля
form.addEventListener("focusout", (event) => {
  const input = event.target;
  if (fields.includes(input)) {
    input.dataset.touched = "true";
    checkPasswords();
    showError(input);
  }
});

// А в поле, где ошибка уже показана, — проверяем на каждый ввод, чтобы она исчезла сразу после исправления
form.addEventListener("input", (event) => {
  const input = event.target;
  checkPasswords();
  if (input.dataset.touched) {
    showError(input);
  }
  if (input === password && password2.dataset.touched) {
    showError(password2);
  }
});

async function send(data) {
  button.disabled = true;
  showFormStatus("Отправляем…");
  try {
    const response = await fetch(SIGNUP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`Сервер ответил ошибкой ${response.status}`);
    }
    const user = await response.json();
    showFormStatus(`Готово! Сервер создал пользователя ${user.username} с номером ${user.id}.`, "ok");
    form.reset();
    for (const input of fields) {
      delete input.dataset.touched;
      input.removeAttribute("aria-invalid");
    }
  } catch (error) {
    console.error(error);
    showFormStatus("Не получилось отправить. Проверьте интернет и попробуйте ещё раз.", "error");
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkPasswords();
  for (const input of fields) {
    input.dataset.touched = "true";
    showError(input);
  }

  const firstInvalid = fields.find((input) => !input.validity.valid);
  if (firstInvalid) {
    firstInvalid.focus(); // сразу к первой ошибке — особенно важно на телефоне и без мыши
    showFormStatus("Проверьте поля, отмеченные красным.", "error");
    return;
  }

  // Все поля формы одним объектом: { name: "…", username: "…", … }
  const values = Object.fromEntries(new FormData(form));
  // Пароль в учебный сервис не отправляем: он никому не нужен, а приучаться слать пароли куда попало — вредно
  send({ firstName: values.name, username: values.username, email: values.email });
});
