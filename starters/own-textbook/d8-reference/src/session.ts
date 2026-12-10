// Запуск учебника после входа: модули, имя, отметки. Страницу не трогает — как data.ts.
// Раньше это была функция start() в main.ts, теперь её вызывает App.tsx через useFetch
import * as api from "./api.ts";
import { clearData, isOfflineMode, loadModules } from "./data.ts";
import { clearLocalProgress, pullProgress, readLocalProgress } from "./progress.ts";
import { readText, remove, writeText } from "./storage.ts";
import type { Module, Progress } from "./types.ts";

export type SessionData = {
  modules: Module[];
  offline: boolean; // сервер недоступен: копия данных, отметки только в этом браузере
  name: string;
  progress: Progress;
};

export async function loadSession(): Promise<SessionData> {
  const modules = await loadModules();
  if (isOfflineMode()) {
    return {
      modules,
      offline: true,
      name: readText("my:name") ?? "",
      progress: readLocalProgress(),
    };
  }
  // Два независимых запроса — одновременно, урок 6.2
  const [me, progress] = await Promise.all([api.getMe(), pullProgress()]);
  writeText("my:name", me.name);
  return { modules, offline: false, name: me.name, progress };
}

// Выход или «сеанс закончился»: всё, что осталось от прошлого ученика, — забыть
export function forgetSession(): void {
  clearData();
  clearLocalProgress();
  remove("my:name");
}
