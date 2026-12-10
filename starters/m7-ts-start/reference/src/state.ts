// Состояние приложения: один объект на всё приложение и одно место, где он меняется
import type { AppState } from "./types.ts";

let state: AppState = {
  status: "",
  message: "Найдите город — и здесь появится температура.",
  searching: false,
  found: [],
  selected: null,
  temperature: null,
  recent: [],
};

let listener: (state: AppState) => void = () => {};

export function getState(): AppState {
  return state;
}

// Поменять часть полей и сообщить подписчику — обычно это отрисовка
export function setState(changes: Partial<AppState>): void {
  state = { ...state, ...changes };
  listener(state);
}

export function onStateChange(callback: (state: AppState) => void): void {
  listener = callback;
}
