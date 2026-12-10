// Статистика: сколько уроков пройдено по дням и серия дней подряд — урок 13.Д.
// Сервер учебника хранит только отметки, без дат. Поэтому день, когда урок стал пройденным,
// сайт запоминает сам — в своём ключе "my:done-log", только в этом браузере
import { addDays, isDayKey, lastDays } from "./dates.ts";
import { isDone } from "./progress.ts";
import { readJSON, writeJSON } from "./storage.ts";
import type { Module, Progress } from "./types.ts";

// id урока → день, когда он стал пройденным: { "4-3": "2026-12-03" }
export type DoneLog = Record<string, string>;

export function isDoneLog(value: unknown): value is DoneLog {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(isDayKey)
  );
}

// Отметки поменялись — обновить дневник. Урок стал пройденным — запомнить день,
// если его ещё нет (первый день остаётся). Перестал быть пройденным — убрать
export function updateDoneLog(log: DoneLog, changes: Progress, today: string): DoneLog {
  const next = { ...log };
  for (const [key, value] of Object.entries(changes)) {
    const id = /^fsn:done:(.+)\.html$/.exec(key)?.[1];
    if (id === undefined) continue;
    if (value === true) next[id] ??= today;
    else delete next[id];
  }
  return next;
}

// Чтение и запись дневника — единственное место, где он касается localStorage
export function readDoneLog(): DoneLog {
  return readJSON("my:done-log", isDoneLog) ?? {};
}

export function recordDone(changes: Progress, today: string): void {
  writeJSON("my:done-log", updateDoneLog(readDoneLog(), changes, today));
}

// Серия: сколько дней подряд проходили хотя бы один урок, считая назад от сегодня.
// Сегодня ещё ничего не прошли — серия не прервана, считаем от вчера: день ещё не кончился.
// best — самая длинная серия за всё время
export function streak(days: string[], today: string): { current: number; best: number } {
  const set = new Set(days);
  let day = set.has(today) ? today : addDays(today, -1);
  let current = 0;
  while (set.has(day)) {
    current += 1;
    day = addDays(day, -1);
  }

  let best = 0;
  let run = 0;
  let previous = "";
  for (const day of [...set].sort()) {
    run = previous !== "" && addDays(previous, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return { current, best };
}

export type Stats = {
  done: number; // пройдено уроков по отметкам сервера
  dated: number; // из них — с днём в дневнике этого браузера
  today: number;
  current: number; // серия сейчас
  best: number; // лучшая серия
  days: { day: string; count: number }[]; // последние 14 дней, от старых к новым
};

// Всё для страницы статистики. Дневник сверяется с отметками сервера: если урок
// перестал быть пройденным (например, галочку сняли на официальном сайте), он не считается
export function buildStats(
  modules: Module[],
  progress: Progress,
  log: DoneLog,
  today: string,
): Stats {
  const lessons = modules.flatMap((module) => module.lessons);
  const done = lessons.filter((lesson) => isDone(progress, lesson.id));
  const dates = done.map((lesson) => log[lesson.id]).filter((day) => day !== undefined);
  const count = (day: string) => dates.filter((date) => date === day).length;

  return {
    done: done.length,
    dated: dates.length,
    today: count(today),
    ...streak(dates, today),
    days: lastDays(today, 14).map((day) => ({ day, count: count(day) })),
  };
}
