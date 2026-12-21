// Данные учебника — копия папки data/ из архива data.zip с сайта учебника.
// Vite превращает импорт JSON в обычный объект JS.
import modules from "./data/modules.json";
import lesson43 from "./data/lessons/4-3.json";
import lesson44 from "./data/lessons/4-4.json";
import lesson4d from "./data/lessons/4-d.json";

// Уроки целиком (с текстом). Скопировали ещё один JSON — допишите импорт и добавьте сюда.
const lessons = [lesson43, lesson44, lesson4d];

export { modules };

// Урок целиком или undefined, если его JSON не скопирован
export function getLesson(id) {
  return lessons.find((lesson) => lesson.id === id);
}

// Номер и название урока — есть в modules.json для всех уроков, даже не скопированных
export function getLessonInfo(id) {
  for (const module of modules) {
    const info = module.lessons.find((lesson) => lesson.id === id);
    if (info) {
      return info;
    }
  }
  return undefined;
}
