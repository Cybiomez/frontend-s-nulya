// Отрисовка страниц: вход, загрузка, ошибка, главная и урок.
// Сами ничего не загружают: данные приходят параметрами или из data.ts, который их уже загрузил
import { getModules, getLessonInfo } from "./data.ts";
import { getChecks, saveChecks, isDone, getLast, setLast, countDone } from "./progress.ts";
import type { Lesson, LessonInfo } from "./types.ts";

// Создать элемент с классом и текстом. Текст — через textContent, как в уроке 5.6.
// Тип результата зависит от тега: el("a") — HTMLAnchorElement, el("progress") — HTMLProgressElement
function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text = "",
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function lessonHref(id: string): string {
  return `#/lessons/${id}`;
}

// Ссылка на урок в списке: номер, название, «доп.», галочка «пройдено»
function lessonLink(info: LessonInfo, currentId?: string): HTMLAnchorElement {
  const link = el("a", "lesson-link");
  link.href = lessonHref(info.id);
  link.append(el("span", "lesson-link__num", info.num), info.title);
  if (info.optional) {
    link.classList.add("lesson-link--extra");
    link.append(el("span", "badge", "доп."));
  }
  if (info.id === currentId) {
    link.setAttribute("aria-current", "page");
  }
  if (isDone(info.id)) {
    link.append(el("span", "lesson-link__done", "✓"));
  }
  return link;
}

function lessonList(lessons: LessonInfo[], currentId?: string): HTMLOListElement {
  const list = el("ol", "lessons");
  for (const info of lessons) {
    const item = el("li");
    item.append(lessonLink(info, currentId));
    list.append(item);
  }
  return list;
}

// Полоска прогресса: <progress max="всего" value="пройдено">
function bar(done: number, total: number): HTMLProgressElement {
  const progress = el("progress", "bar", `${done} из ${total}`);
  progress.max = total;
  progress.value = done;
  return progress;
}

// Плашка «Продолжить» и общий процент
function dash(): HTMLElement {
  const all = getModules().flatMap((module) => module.lessons);
  const main = all.filter((lesson) => !lesson.optional); // основной путь
  const extra = all.filter((lesson) => lesson.optional); // линия «Свой учебник»
  const mainDone = countDone(main);
  const percent = main.length ? Math.round((mainDone / main.length) * 100) : 0;

  const total = el("div", "total");
  total.append(
    el("p", "total__num", `${percent}%`),
    el("p", "total__text", `основной путь: ${mainDone} из ${main.length} уроков`),
    bar(mainDone, main.length),
    el("p", "total__extra", `необязательные: ${countDone(extra)} из ${extra.length}`),
  );

  // Последний открытый урок; если ещё ничего не открывали — первый урок учебника
  const info = getLessonInfo(getLast()) ?? all[0];
  const go = el("a", "continue");
  go.href = lessonHref(info.id);
  go.append(
    el("span", "continue__label", getLast() ? "Продолжить" : "Начать"),
    el("span", "continue__where", `Модуль ${info.module}, урок ${info.num}`),
    el("span", "continue__title", info.title),
  );

  const section = el("section", "dash");
  section.setAttribute("aria-label", "Мой прогресс");
  section.append(go, total);
  return section;
}

export function renderHome(app: HTMLElement): void {
  document.title = "Мой учебник — Фронтенд с нуля";

  const hero = el("section", "hero");
  hero.append(
    el("p", "kicker", "Фронтенд с нуля"),
    el("h1", "hero__title", "Учебник, который я собираю сам"),
    el(
      "p",
      "hero__lead",
      "Те же уроки, что на официальном сайте, только интерфейс мой. Уроки и отметки — с сервера учебника.",
    ),
  );

  const grid = el("section", "modules");
  for (const module of getModules()) {
    const card = el("article", "module");
    const head = el("header", "module__head");
    head.append(
      el("p", "module__num", `Модуль ${module.id}`),
      el("h2", "module__title", module.title),
    );
    card.append(head);
    if (module.lessons.length === 0) {
      card.classList.add("module--soon");
      card.append(el("p", "module__lead", "Пишется."));
    } else {
      const main = module.lessons.filter((lesson) => !lesson.optional);
      const done = countDone(main);
      const progress = el("div", "module__progress");
      progress.append(bar(done, main.length), el("span", "", `${done} из ${main.length}`));
      card.append(el("p", "module__lead", module.lead), progress, lessonList(module.lessons));
    }
    grid.append(card);
  }

  app.replaceChildren(hero, dash(), grid);
}

// Оглавление сбоку: модули с уроками, текущий модуль раскрыт
function toc(currentId: string, currentModule: number): HTMLElement {
  const nav = el("nav", "toc");
  nav.setAttribute("aria-label", "Оглавление");
  for (const module of getModules()) {
    if (module.lessons.length === 0) {
      continue;
    }
    const details = el("details", "toc__group");
    details.open = module.id === currentModule;
    details.append(
      el("summary", "toc__module", `${module.id}. ${module.title}`),
      lessonList(module.lessons, currentId),
    );
    nav.append(details);
  }
  return nav;
}

// Ссылка «Назад» или «Дальше»; если соседа нет (первый или последний урок) — пустой элемент
function pagerLink(id: string | null, label: string, className: string): HTMLElement {
  const info = id ? getLessonInfo(id) : undefined;
  if (!info) {
    return el("span");
  }
  const link = el("a", className);
  link.href = lessonHref(info.id); // не id: TypeScript не знает, что раз есть info, то id не null
  link.append(el("span", "pager__dir", label), `${info.num} ${info.title}`);
  return link;
}

// «Назад» и «Дальше» — по полям prev и next урока
function pager(lesson: Lesson): HTMLElement {
  const nav = el("nav", "pager");
  nav.setAttribute("aria-label", "Соседние уроки");
  nav.append(
    pagerLink(lesson.prev, "← Назад", "pager__link"),
    pagerLink(lesson.next, "Дальше →", "pager__link pager__link--next"),
  );
  return nav;
}

// Галочки «Готово, когда»: вернуть сохранённые и сохранять при каждом щелчке.
// syncNote — строка под уроком: «Сохранено на сервере» или что пошло не так
function setupChecks(
  content: HTMLElement,
  id: string,
  doneNote: HTMLElement,
  syncNote: HTMLElement,
  online: boolean,
): void {
  const boxes = [
    ...content.querySelectorAll<HTMLInputElement>(".task-list-item input[type=checkbox]"),
  ];
  const saved = getChecks(id);
  boxes.forEach((box, index) => {
    box.checked = saved[index] === true;
    box.addEventListener("change", async () => {
      const request = saveChecks(
        id,
        boxes.map((b) => b.checked),
        online,
      );
      doneNote.hidden = !isDone(id); // в зеркало записано сразу — плашку показываем без ожидания
      syncNote.textContent = online
        ? "Сохраняем…"
        : "Нет связи: отметка сохранена только в этом браузере.";
      try {
        await request;
        if (online) {
          syncNote.textContent = "Сохранено на сервере.";
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        syncNote.textContent = `Не сохранилось на сервере: ${message}`;
      }
    });
  });
}

// lesson — урок целиком или undefined, если текста нет (режим «нет связи», урока нет в копии).
// online — отметки уходят на сервер
export function renderLesson(app: HTMLElement, id: string, lesson?: Lesson, online = false): void {
  const info = getLessonInfo(id);
  if (!info) {
    const missing = el("section", "hero");
    const back = el("a", "", "К оглавлению");
    back.href = "#/";
    missing.append(el("h1", "hero__title", "Такого урока нет"), back);
    app.replaceChildren(missing);
    return;
  }

  document.title = `${info.num} ${info.title} — Мой учебник`;
  setLast(id);

  const main = el("main", "lesson");
  const kind = info.optional ? "необязательный урок" : `урок ${info.num}`;
  main.append(
    el("p", "kicker", `Модуль ${info.module} · ${kind}`),
    el("h1", "lesson__title", info.title),
  );

  const doneNote = el("p", "done-note", "✓ Урок пройден");
  doneNote.hidden = !isDone(id);
  main.append(doneNote);

  if (lesson) {
    main.append(el("p", "lesson__lead", lesson.lead));
    const content = el("article", "content");
    // HTML урока — из своих данных, которым мы доверяем. Чужие данные так вставлять нельзя: урок 5.6, XSS
    content.innerHTML = lesson.html;
    const syncNote = el("p", "sync-note");
    syncNote.setAttribute("role", "status");
    setupChecks(content, id, doneNote, syncNote, online);
    main.append(content, syncNote, pager(lesson));
  } else {
    main.append(
      el(
        "p",
        "lesson__lead",
        "Нет связи с сервером, а в запасной копии этого урока нет. Попробуйте позже.",
      ),
    );
  }

  const side = el("aside", "side");
  side.append(toc(id, info.module));

  const layout = el("div", "layout");
  layout.append(side, main);
  app.replaceChildren(layout);
}

// «Загрузка…» на месте страницы
export function renderLoading(app: HTMLElement): void {
  const box = el("section", "state");
  box.setAttribute("aria-busy", "true");
  box.append(el("p", "state__text", "Загрузка…"));
  app.replaceChildren(box);
}

// Сообщение об ошибке и кнопка «Повторить»
export function renderMessage(
  app: HTMLElement,
  title: string,
  text: string,
  retry?: () => void,
): void {
  const box = el("section", "state");
  box.append(el("h1", "state__title", title), el("p", "state__text", text));
  if (retry) {
    const button = el("button", "button", "Повторить");
    button.type = "button";
    button.addEventListener("click", retry);
    box.append(button);
  }
  app.replaceChildren(box);
}

// Поле формы с подписью
function field(
  id: string,
  label: string,
  type: string,
  autocomplete: AutoFill,
): { wrap: HTMLDivElement; input: HTMLInputElement } {
  const wrap = el("div", "login__field");
  const labelEl = el("label", "", label);
  labelEl.htmlFor = id;
  const input = el("input", "login__input");
  input.id = id;
  input.type = type;
  input.autocomplete = autocomplete;
  input.required = true;
  wrap.append(labelEl, input);
  return { wrap, input };
}

// Форма входа. onSubmit(логин, пароль) — промис: успех — main.js сам перерисует страницу, ошибка — покажем под формой
export function renderLogin(
  app: HTMLElement,
  onSubmit: (login: string, password: string) => Promise<void>,
  message = "",
): void {
  document.title = "Вход — Мой учебник";
  const form = el("form", "login");
  const loginField = field("login", "Логин", "text", "username");
  const passwordField = field("password", "Пароль", "password", "current-password");
  const button = el("button", "button", "Войти");
  button.type = "submit";
  const error = el("p", "login__error", message);
  error.setAttribute("role", "alert");

  form.append(
    el("h1", "login__title", "Вход"),
    el("p", "login__lead", "Логин и пароль — те же, что на официальном сайте учебника."),
    loginField.wrap,
    passwordField.wrap,
    button,
    error,
  );

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = "Входим…";
    error.textContent = "";
    try {
      await onSubmit(loginField.input.value.trim(), passwordField.input.value);
    } catch (err) {
      // сервер присылает понятный текст: «Неверный логин или пароль»
      error.textContent = err instanceof Error ? err.message : String(err);
      passwordField.input.value = "";
      passwordField.input.focus();
      button.disabled = false;
      button.textContent = "Войти";
    }
  });

  app.replaceChildren(form);
  loginField.input.focus();
}
