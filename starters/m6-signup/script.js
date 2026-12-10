// Урок 6.5: своя проверка формы и отправка на сервер
const form = document.querySelector(".signup");
const fields = [...form.querySelectorAll(".field__input")];

console.log("Полей в форме:", fields.length);
