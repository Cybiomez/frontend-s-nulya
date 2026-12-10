// Точка входа: вход, запуск, «маршрутизатор» — выбор страницы по адресу после #
import { setupTheme } from "./theme.ts";
import * as api from "./api.ts";
import { loadModules, loadLesson, getLessonInfo, isOfflineMode, clearData } from "./data.ts";
import { pullProgress, clearLocalProgress } from "./progress.ts";
import { readText, remove, writeText } from "./storage.ts";
import { renderHome, renderLesson, renderLogin, renderLoading, renderMessage } from "./views.ts";

// Найти элемент или сразу упасть с понятной ошибкой — урок 7.4
function mustFind<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`На странице нет элемента ${selector}`);
  }
  return element;
}

const app = mustFind<HTMLDivElement>("#app");
const userBox = mustFind<HTMLSpanElement>(".user");
const userName = mustFind<HTMLSpanElement>(".user__name");
const logoutButton = mustFind<HTMLButtonElement>(".logout");
const offlineBar = mustFind<HTMLDivElement>(".offline");
const retryButton = mustFind<HTMLButtonElement>(".offline__retry");

const LESSON_PREFIX = "#/lessons/";

let started = false; // вошли и загрузили модули — можно рисовать страницы
let lastRoute = 0; // номер последнего перехода — чтобы медленный ответ не перебил новый

// В catch ошибка — unknown: бросить можно что угодно. Текст достаём, только убедившись, что это Error
function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Что-то пошло не так";
}

function showUser(name: string | null): void {
  userName.textContent = name ?? "";
  userBox.hidden = !name;
}

function showOfflineBar(): void {
  offlineBar.hidden = !isOfflineMode();
}

// Форма входа. Всё, что осталось от прошлого ученика, — забыть
function showLogin(message?: string): void {
  started = false;
  clearData();
  clearLocalProgress();
  remove("my:name"); // имя ученика: его показываем и в режиме «нет связи»
  showUser("");
  offlineBar.hidden = true;
  renderLogin(app, handleLogin, message);
}

// Отправка формы входа. Ошибку (неверный пароль, нет связи) покажет сама форма
async function handleLogin(loginName: string, password: string): Promise<void> {
  const data = await api.login(loginName, password);
  writeText("my:name", data.name);
  await start();
}

// Запуск: модули, имя и отметки — с сервера. Нет связи — копия данных и отметки из этого браузера
async function start(): Promise<void> {
  renderLoading(app);
  try {
    await loadModules();
    if (!isOfflineMode()) {
      // Два независимых запроса — одновременно, урок 6.2
      const [me] = await Promise.all([api.getMe(), pullProgress()]);
      writeText("my:name", me.name);
    }
  } catch (error) {
    if (api.isUnauthorized(error)) {
      return; // токен не действует — форму входа уже показал обработчик onUnauthorized
    }
    console.error(error);
    renderMessage(app, "Учебник не загрузился", errorMessage(error), start);
    return;
  }
  showUser(readText("my:name"));
  showOfflineBar();
  started = true;
  route();
}

async function route(): Promise<void> {
  if (!started) {
    return;
  }
  const routeId = ++lastRoute;
  const hash = location.hash; // "#/lessons/4-3", "#/" или пустая строка

  if (!hash.startsWith(LESSON_PREFIX)) {
    renderHome(app);
    window.scrollTo(0, 0);
    return;
  }

  const id = hash.slice(LESSON_PREFIX.length); // "4-3"
  if (!getLessonInfo(id)) {
    renderLesson(app, id); // нет в оглавлении — views покажет «Такого урока нет»
    return;
  }

  renderLoading(app);
  try {
    const lesson = await loadLesson(id);
    if (routeId !== lastRoute) {
      return; // пока ждали, ушли на другую страницу
    }
    showOfflineBar();
    renderLesson(app, id, lesson, !isOfflineMode());
    window.scrollTo(0, 0);
  } catch (error) {
    if (routeId !== lastRoute || api.isUnauthorized(error)) {
      return;
    }
    console.error(error);
    renderMessage(app, "Урок не загрузился", errorMessage(error), route);
  }
}

logoutButton.addEventListener("click", async () => {
  try {
    await api.logout();
  } catch (error) {
    console.error(error); // нет связи — не беда: токен в браузере всё равно забыт
  }
  location.hash = "";
  showLogin();
});

// «Повторить» в полосе «нет связи»: запуститься заново, с сервера
retryButton.addEventListener("click", start);

// Сервер ответил 401 на любой запрос: токен истёк, вышли на другом устройстве, сменили пароль
api.onUnauthorized(() => showLogin("Сеанс закончился. Войдите заново."));

setupTheme(mustFind<HTMLButtonElement>(".theme-toggle"));
window.addEventListener("hashchange", route); // щёлкнули по ссылке «#/…» или нажали «Назад» в браузере

if (api.getToken()) {
  start();
} else {
  showLogin();
}
