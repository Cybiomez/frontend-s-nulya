// Урок 4.5. Подключаем CSS Module: Vite вернёт объект «имя из файла → настоящее имя класса»
import styles from "./notice.module.css"

console.log(styles) // откройте консоль DevTools: { notice: "_notice_…" }

// Ставим плашке настоящий класс. Подробно про JavaScript — в модуле 5.
document.querySelector("#notice").classList.add(styles.notice)
