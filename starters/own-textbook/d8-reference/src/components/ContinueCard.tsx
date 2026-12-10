// Плашка «Продолжить» — последний открытый урок; если ещё ничего не открывали — «Начать» с первого
import { getLessonInfo } from "../data.ts";
import { getLast } from "../progress.ts";
import type { LessonInfo } from "../types.ts";

type Props = {
  first: LessonInfo; // первый урок учебника
};

export function ContinueCard({ first }: Props) {
  const last = getLast();
  const info = getLessonInfo(last) ?? first;

  return (
    <a className="continue" href={`#/lessons/${info.id}`}>
      <span className="continue__label">{last ? "Продолжить" : "Начать"}</span>
      <span className="continue__where">
        Модуль {info.module}, урок {info.num}
      </span>
      <span className="continue__title">{info.title}</span>
    </a>
  );
}
