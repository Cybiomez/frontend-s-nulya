# Стартовый набор: «Трекер привычек» (урок 8.8)

Проект модуля 8: привычки, отметки по дням недели, серия дней подряд, сохранение в localStorage, выкладка
на GitHub Pages с проверкой перед сборкой. В модуле 9 он получит маршруты, вход и общее хранилище, в модуле 10 —
тесты.

## Что в папке

| Файл                                                                  | Что это                                                                                          |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `package.json`, `package-lock.json`                                   | React 19, TypeScript 6, Vite, ESLint, Prettier, `clsx`; команды `dev`, `build`, `lint`, `format` |
| `tsconfig*.json`, `eslint.config.js`, `.prettierrc`, `.gitattributes` | настройки из урока 8.1                                                                           |
| `vite.config.ts`                                                      | плагин React и `base: "/habits/"` для GitHub Pages                                               |
| `.github/workflows/deploy.yml`                                        | линтер, сборка и выкладка, как в уроке 7.7                                                       |
| `src/main.tsx`, `src/index.css`                                       | точка входа и общие стили                                                                        |
| `src/App.tsx`                                                         | заготовка: заголовок, остальное пишется в уроке                                                  |
| `src/lib/dates.ts`                                                    | готовые функции для дат: ключ дня `"2026-12-03"`, дни недели, подписи, «3 дня»                   |
| `src/**/*.module.css`                                                 | готовое оформление компонентов: классы, которые используются в уроке                             |
| `reference/`                                                          | эталон после урока 8.8. **Подсматривать после своей попытки**                                    |

Пишется в уроке: `src/types.ts`, `src/lib/habits.ts`, `src/hooks/useLocalStorage.ts`, компоненты
`src/components/HabitForm.tsx`, `HabitList.tsx`, `HabitRow.tsx`, `src/App.tsx` и проверка серии
`check-streak.ts` (`node check-streak.ts` печатает четыре `true`).

## Как запустить

```
npm install
npm run dev
```

Проверки: `npx tsc -b`, `npm run lint`, `npm run build`.
