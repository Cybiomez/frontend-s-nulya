// Типы ответов API учебника — по описанию docs/api.md в репозитории учебника.
// Тот же формат у копии данных в src/data, поэтому типы общие

// Урок в списке модуля: элемент lessons из GET modules
export type LessonInfo = {
  id: string; // "4-3", у необязательных — "4-d"
  num: string; // "4.3" или "4.Д"
  title: string;
  module: number;
  optional: boolean; // урок линии «Свой учебник»
};

// Модуль: GET modules возвращает массив модулей
export type Module = {
  id: number;
  title: string;
  lead: string;
  lessons: LessonInfo[]; // у модулей, которые ещё пишутся, — пустой массив
};

// Урок целиком: GET lessons/<id>. «&» — всё, что в LessonInfo, и ещё четыре поля
export type Lesson = LessonInfo & {
  lead: string;
  prev: string | null; // id соседнего урока; у первого урока — null
  next: string | null; // у последнего — null
  html: string; // готовый HTML урока
};

// Отметки: GET progress и POST progress.
// "fsn:4-3.html" → галочки «Готово, когда» по порядку, "fsn:done:4-3.html" → урок пройден целиком
export type Progress = Record<string, boolean | boolean[]>;

// POST login
export type LoginResponse = {
  token: string;
  login: string;
  name: string;
  expires: number; // когда токен истечёт, секунды с 1970 года
};

// GET me
export type Me = {
  login: string;
  name: string;
};

// POST logout и POST progress
export type OkResponse = {
  ok: boolean;
};

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
