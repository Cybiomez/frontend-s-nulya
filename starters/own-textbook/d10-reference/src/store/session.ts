// Состояние входа — общее хранилище Zustand (урок 9.2). Его читают охрана маршрутов, шапка,
// полоса «нет связи» и data.ts — то есть и вне React. Сам токен по-прежнему хранит api.ts
import { create } from "zustand";
import * as api from "../api.ts";
import { forgetLocal } from "../progress.ts";
import { queryClient } from "../queryClient.ts";

type SessionState = {
  loggedIn: boolean;
  offline: boolean; // сервер недоступен: копия данных, отметки только в этом браузере
  message: string; // для формы входа: «Сеанс закончился…» или пусто
  signIn: () => void;
  signOut: (message?: string) => void;
  setOffline: (offline: boolean) => void;
};

export const useSession = create<SessionState>()((set) => ({
  loggedIn: api.getToken() !== null,
  offline: false,
  message: "",
  signIn: () => set({ loggedIn: true, message: "" }),
  signOut: (message = "") => set({ loggedIn: false, offline: false, message }),
  setOffline: (offline) => set({ offline }),
}));

// Выход или «сеанс закончился»: выйти и забыть всё, что осталось от прошлого ученика, —
// зеркало отметок, имя и весь кэш запросов. Сначала выход: охрана маршрутов уберёт страницы учебника,
// и стёртые запросы никто не станет загружать заново
export function endSession(message = ""): void {
  useSession.getState().signOut(message);
  forgetLocal();
  queryClient.clear();
}
