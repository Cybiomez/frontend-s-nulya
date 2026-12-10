// Точка входа: вход, запуск, «маршрутизатор» — выбор страницы по адресу после #
import { setupTheme } from "./theme.js";
import * as api from "./api.js";
import { loadModules, loadLesson, getLessonInfo, isOfflineMode, clearData } from "./data.js";
import { pullProgress, clearLocalProgress } from "./progress.js";
import { renderHome, renderLesson, renderLogin, renderLoading, renderMessage } from "./views.js";

const app = document.querySelector("#app");
const userBox = document.querySelector(".user");
const userName = document.querySelector(".user__name");
const logoutButton = document.querySelector(".logout");
const offlineBar = document.querySelector(".offline");
const retryButton = document.querySelector(".offline__retry");

const LESSON_PREFIX = "#/lessons/";
const NAME_KEY = "my:name"; // имя ученика — чтобы показать его и в режиме «нет связи»

let started = false; // вошли и загрузили модули — можно рисовать страницы
let lastRoute = 0; // номер последнего перехода — чтобы медленный ответ не перебил новый

function showUser(name) {
  userName.textContent = name || "";
  userBox.hidden = !name;
}

function showOfflineBar() {
  offlineBar.hidden = !isOfflineMode();
}

// Форма входа. Всё, что осталось от прошлого ученика, — забыть
function showLogin(message) {
  started = false;
  clearData();
  clearLocalProgress();
  localStorage.removeItem(NAME_KEY);
  showUser("");
  offlineBar.hidden = true;
  renderLogin(app, handleLogin, message);
}

// Отправка формы входа. Ошибку (неверный пароль, нет связи) покажет сама форма
async function handleLogin(loginName, password) {
  const data = await api.login(loginName, password);
  localStorage.setItem(NAME_KEY, data.name);
  await start();
}

// Запуск: модули, имя и отметки — с сервера. Нет связи — копия данных и отметки из этого браузера
async function start() {
  renderLoading(app);
  try {
    await loadModules();
    if (!isOfflineMode()) {
      // Два независимых запроса — одновременно, урок 6.2
      const [me] = await Promise.all([api.getMe(), pullProgress()]);
      localStorage.setItem(NAME_KEY, me.name);
    }
  } catch (error) {
    if (error.status === 401) {
      return; // токен не действует — форму входа уже показал обработчик onUnauthorized
    }
    console.error(error);
    renderMessage(app, "Учебник не загрузился", error.message, start);
    return;
  }
  showUser(localStorage.getItem(NAME_KEY));
  showOfflineBar();
  started = true;
  route();
}

async function route() {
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
    if (routeId !== lastRoute || error.status === 401) {
      return;
    }
    console.error(error);
    renderMessage(app, "Урок не загрузился", error.message, route);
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

setupTheme(document.querySelector(".theme-toggle"));
window.addEventListener("hashchange", route); // щёлкнули по ссылке «#/…» или нажали «Назад» в браузере

if (api.getToken()) {
  start();
} else {
  showLogin();
}
