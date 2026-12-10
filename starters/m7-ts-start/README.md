# Песочница TypeScript: «Поиск города» (уроки 7.1–7.6)

Проект `ts-start` ученик создаёт сам мастером Vite в уроке 7.1 (`npm create vite@latest ts-start`, Vanilla →
TypeScript). Здесь — то, что к нему добавляется по ходу модуля, и эталоны.

## Что в папке

| Файл | Что это |
|---|---|
| `index.html`, `style.css` | урок 7.4: разметка и оформление страницы «Поиск города». `index.html` — в корень проекта, `style.css` — в `src` |
| `reference-7.4/main.ts` | эталон урока 7.4: вся страница в одном файле — типы DOM и проверка ответов Open-Meteo |
| `reference/` | проект после уроков 7.5–7.6. **Подсматривать после своей попытки** |

## Что в эталоне

- `src/practice/types.ts` — урок 7.2: типы, объединения, `null` и сужение; `node src/practice/types.ts`;
- `src/practice/functions.ts`, `todos.ts`, `check-todos.ts` — урок 7.3: функции, дженерики, `unknown`;
  `node src/practice/check-todos.ts` печатает четыре `true`;
- `src/types.ts`, `api.ts`, `storage.ts`, `state.ts`, `ui.ts`, `main.ts` — урок 7.5: модули по обязанностям,
  состояние и отрисовка, класс `ApiError`, «Недавние» в localStorage;
- `eslint.config.js`, `.prettierrc`, `.gitattributes`, `.github/workflows/check.yml` — урок 7.6: ESLint,
  Prettier и проверка в GitHub Actions. TypeScript в эталоне — 6.0: `typescript-eslint` пока не поддерживает 7.

## Как запустить

```
cd reference
npm install
npm run dev
```

Проверки: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
