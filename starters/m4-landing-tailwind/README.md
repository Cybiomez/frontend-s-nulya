# Стартовый набор: лендинг «Круг» на Tailwind (модуль 4)

Лендинг из модуля 2 (это эталон `m2-landing/reference`), уже оформленный как Node-проект с Vite.
В уроке 4.3 его часть переписывается на Tailwind CSS, а плашка над первым экраном — на CSS Modules.
В уроке 4.4 лендинг выкладывается на GitHub Pages через GitHub Actions.

## Что в папке

| Файл | Что это |
|---|---|
| `index.html`, `style.css` | лендинг на БЭМ, как в конце модуля 2 |
| `package.json`, `package-lock.json` | Node-проект с Vite: `npm install`, затем `npm run dev` |
| `reference/` | эталон после уроков 4.3 и 4.4: Tailwind v4, `@theme` с цветами в `oklch`, слои `@layer`, `:where()`, CSS Module. **Подсматривать после своей попытки** |

## Что изменилось в эталоне

- Секции «Почему у нас спокойно» и «Курсы и занятия» свёрстаны классами Tailwind, их правила убраны из `style.css`.
- Остальные блоки остались на БЭМ и лежат в `@layer components`, общие правила для тегов — в `@layer base`.
- Класс-обёртка переименован в `wrapper`: в Tailwind есть свой класс с прежним именем, и он менял ширину страницы.
- Плашка «Новый набор» получает класс из `notice.module.css` через `main.js`.
- В `vite.config.js` задан `base: "/landing-tailwind/"` — сайт живёт не в корне домена, а по адресу `https://<логин>.github.io/landing-tailwind/` (урок 4.4). Если ваш репозиторий называется иначе, поменяйте имя в `base`.
- `.github/workflows/deploy.yml` — сборка и выкладка на GitHub Pages после каждого `push` в `main` (урок 4.4).
