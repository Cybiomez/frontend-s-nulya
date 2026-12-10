// Состояние приложения: один объект и одно место, где он меняется — урок 7.5
import type { AppState } from "./types.ts";

let state: AppState = {
  status: "",
  message: "Найдите город — и здесь появится погода.",
  searching: false,
  found: [],
  current: null,
  forecast: null,
  favorites: [],
};

let listener: (state: AppState) => void = () => {};

export function getState(): AppState {
  return state;
}

// Поменять часть полей и сообщить подписчику — отрисовке
export function setState(changes: Partial<AppState>): void {
  state = { ...state, ...changes };
  listener(state);
}

export function onStateChange(callback: (state: AppState) => void): void {
  listener = callback;
}
