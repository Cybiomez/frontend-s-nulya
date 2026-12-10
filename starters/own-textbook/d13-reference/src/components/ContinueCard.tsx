// Плашка «Продолжить» — последний открытый урок; если ещё ничего не открывали — «Начать» с первого.
// Что показать, решает continueTarget из data.ts — её проверяют тесты (урок 10.Д)
import { Link } from "react-router";
import { continueTarget } from "../data.ts";
import { getLast } from "../progress.ts";
import type { Module } from "../types.ts";

type Props = {
  modules: Module[];
};

export function ContinueCard({ modules }: Props) {
  const target = continueTarget(modules, getLast());
  if (!target) {
    return null; // уроков ещё нет
  }
  const { lesson, resume } = target;

  return (
    <Link className="continue" to={`/lessons/${lesson.id}`}>
      <span className="continue__label">{resume ? "Продолжить" : "Начать"}</span>
      <span className="continue__where">
        Модуль {lesson.module}, урок {lesson.num}
      </span>
      <span className="continue__title">{lesson.title}</span>
    </Link>
  );
}
