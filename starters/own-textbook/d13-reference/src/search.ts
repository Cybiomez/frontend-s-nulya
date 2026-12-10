// Поиск по урокам — урок 13.Д. Чистые функции: ищем в оглавлении, которое уже загружено,
// без запросов к серверу. Те же правила, что у поиска «Заметок» из модуля 13
import type { LessonInfo, Module } from "./types.ts";

// Текст для сравнения: нижний регистр по-русски, ё = е, «4,3» = «4.3», пробелы схлопнуты
export function normalize(text: string): string {
  return text
    .toLocaleLowerCase("ru-RU")
    .replaceAll("ё", "е")
    .replaceAll(",", ".")
    .replace(/\s+/g, " ")
    .trim();
}

// Уроки, у которых в номере или названии есть все слова запроса. Порядок — как в учебнике.
// Пустой запрос — пустой результат: показывать все 100 уроков незачем, для этого есть оглавление
export function searchLessons(modules: Module[], query: string): LessonInfo[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (words.length === 0) return [];
  return modules
    .flatMap((module) => module.lessons)
    .filter((lesson) => {
      const text = normalize(`${lesson.num} ${lesson.title}`);
      return words.every((word) => text.includes(word));
    });
}
