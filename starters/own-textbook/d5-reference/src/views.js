// Отрисовка страниц: главная со списком модулей и страница урока
import { modules, getLesson, getLessonInfo } from "./data.js";
import { getChecks, saveChecks, isDone, getLast, setLast, countDone } from "./progress.js";

// Создать элемент с классом и текстом. Текст — через textContent, как в уроке 5.6
function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function lessonHref(id) {
  return `#/lessons/${id}`;
}

// Ссылка на урок в списке: номер, название, «доп.», галочка «пройдено»
function lessonLink(info, currentId) {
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

function lessonList(lessons, currentId) {
  const list = el("ol", "lessons");
  for (const info of lessons) {
    const item = el("li");
    item.append(lessonLink(info, currentId));
    list.append(item);
  }
  return list;
}

// Полоска прогресса: <progress max="всего" value="пройдено">
function bar(done, total) {
  const progress = el("progress", "bar", `${done} из ${total}`);
  progress.max = total;
  progress.value = done;
  return progress;
}

// Плашка «Продолжить» и общий процент
function dash() {
  const all = modules.flatMap((module) => module.lessons);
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
  const info = getLessonInfo(getLast()) || all[0];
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

export function renderHome(app) {
  document.title = "Мой учебник — Фронтенд с нуля";

  const hero = el("section", "hero");
  hero.append(
    el("p", "kicker", "Фронтенд с нуля"),
    el("h1", "hero__title", "Учебник, который я собираю сам"),
    el("p", "hero__lead", "Те же уроки, что на официальном сайте, только интерфейс мой. Данные — из копии папки data."),
  );

  const grid = el("section", "modules");
  for (const module of modules) {
    const card = el("article", "module");
    const head = el("header", "module__head");
    head.append(el("p", "module__num", `Модуль ${module.id}`), el("h2", "module__title", module.title));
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
function toc(currentId, currentModule) {
  const nav = el("nav", "toc");
  nav.setAttribute("aria-label", "Оглавление");
  for (const module of modules) {
    if (module.lessons.length === 0) {
      continue;
    }
    const details = el("details", "toc__group");
    details.open = module.id === currentModule;
    details.append(el("summary", "toc__module", `${module.id}. ${module.title}`), lessonList(module.lessons, currentId));
    nav.append(details);
  }
  return nav;
}

// Ссылка «Назад» или «Дальше»; если соседа нет (первый или последний урок) — пустой элемент
function pagerLink(id, label, className) {
  const info = id ? getLessonInfo(id) : undefined;
  if (!info) {
    return el("span");
  }
  const link = el("a", className);
  link.href = lessonHref(id);
  link.append(el("span", "pager__dir", label), `${info.num} ${info.title}`);
  return link;
}

// «Назад» и «Дальше» — по полям prev и next урока
function pager(lesson) {
  const nav = el("nav", "pager");
  nav.setAttribute("aria-label", "Соседние уроки");
  nav.append(
    pagerLink(lesson.prev, "← Назад", "pager__link"),
    pagerLink(lesson.next, "Дальше →", "pager__link pager__link--next"),
  );
  return nav;
}

// Галочки «Готово, когда»: вернуть сохранённые и сохранять при каждом щелчке
function setupChecks(content, id, doneNote) {
  const boxes = [...content.querySelectorAll(".task-list-item input[type=checkbox]")];
  const saved = getChecks(id);
  boxes.forEach((box, index) => {
    box.checked = saved[index] === true;
    box.addEventListener("change", () => {
      saveChecks(id, boxes.map((b) => b.checked));
      doneNote.hidden = !isDone(id);
    });
  });
}

export function renderLesson(app, id) {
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
  const lesson = getLesson(id);

  const main = el("main", "lesson");
  const kind = info.optional ? "необязательный урок" : `урок ${info.num}`;
  main.append(el("p", "kicker", `Модуль ${info.module} · ${kind}`), el("h1", "lesson__title", info.title));

  const doneNote = el("p", "done-note", "✓ Урок пройден");
  doneNote.hidden = !isDone(id);
  main.append(doneNote);

  if (lesson) {
    main.append(el("p", "lesson__lead", lesson.lead));
    const content = el("article", "content");
    // HTML урока — из своих данных, которым мы доверяем. Чужие данные так вставлять нельзя: урок 5.6, XSS
    content.innerHTML = lesson.html;
    setupChecks(content, id, doneNote);
    main.append(content, pager(lesson));
  } else {
    main.append(
      el("p", "lesson__lead", `Текста этого урока нет в копии данных. Скопируйте data/lessons/${id}.json в src/data/lessons и добавьте импорт в src/data.js.`),
    );
  }

  const side = el("aside", "side");
  side.append(toc(id, info.module));

  const layout = el("div", "layout");
  layout.append(side, main);
  app.replaceChildren(layout);
}
