// Плашка «Продолжить» — последний открытый урок; если ещё ничего не открывали — «Начать» с первого
import { Link } from "react-router";
import { getLessonInfo } from "../data.ts";
import { getLast } from "../progress.ts";
import type { Module } from "../types.ts";

type Props = {
  modules: Module[];
};

export function ContinueCard({ modules }: Props) {
  const last = getLast();
  const info = getLessonInfo(modules, last) ?? modules.flatMap((module) => module.lessons)[0];
  if (!info) {
    return null; // уроков ещё нет
  }

  return (
    <Link className="continue" to={`/lessons/${info.id}`}>
      <span className="continue__label">{last ? "Продолжить" : "Начать"}</span>
      <span className="continue__where">
        Модуль {info.module}, урок {info.num}
      </span>
      <span className="continue__title">{info.title}</span>
    </Link>
  );
}
