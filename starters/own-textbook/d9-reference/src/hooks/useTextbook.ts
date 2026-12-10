// Модули и отметки для страниц внутри учебника. Их загружает Textbook.tsx и передаёт
// через <Outlet context>: страницы получают уже загруженное, без проверок «а вдруг ещё грузится»
import { useOutletContext } from "react-router";
import type { Module, Progress } from "../types.ts";

export type TextbookContext = {
  modules: Module[];
  progress: Progress;
};

export function useTextbook(): TextbookContext {
  return useOutletContext<TextbookContext>();
}
