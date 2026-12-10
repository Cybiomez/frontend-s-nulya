// Маленький учебник для тестов: два модуля, три урока, один из них необязательный
import type { Module } from "../types.ts";

export const modules: Module[] = [
  {
    id: 1,
    title: "HTML и CSS",
    lead: "",
    lessons: [
      { id: "1-1", num: "1.1", title: "Скелет страницы", module: 1, optional: false },
      { id: "1-2", num: "1.2", title: "Ссылки", module: 1, optional: false },
    ],
  },
  {
    id: 4,
    title: "Стили",
    lead: "",
    lessons: [
      { id: "4-3", num: "4.3", title: "CSS Modules и Tailwind", module: 4, optional: false },
      { id: "4-d", num: "4.Д", title: "Свой учебник", module: 4, optional: true },
    ],
  },
  { id: 11, title: "Next.js", lead: "", lessons: [] }, // модуль, который ещё пишется
];
