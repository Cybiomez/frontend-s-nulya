# Стартовый набор: «Трекер привычек» со входом (урок 9.5)

Продолжение проекта из урока 8.8: у трекера появляются страницы с адресами, вход через учебный сервер DummyJSON
и общее хранилище Zustand. Своего проекта из 8.8 нет — возьмите за основу `starters/m8-habits/reference`.

## Что в папке

Папка `src` — готовые файлы, которые копируются поверх `src` вашего проекта:

| Файл                                                                             | Что это                                                             |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `src/lib/dates.ts`                                                               | то же, что в 8.8, плюс `lastDays(день, n)` — последние `n` дней     |
| `src/index.css`                                                                  | то же плюс цвет ссылок                                              |
| `src/components/Layout.module.css`                                               | оформление макета: бывший `App.module.css` плюс меню и пользователь |
| `src/components/HabitRow.module.css`                                             | то же плюс название-ссылка                                          |
| `src/pages/LoginPage.module.css`, `HabitPage.module.css`, `StatsPage.module.css` | оформление новых страниц                                            |
| `reference/`                                                                     | эталон после урока 9.5. **Подсматривать после своей попытки**       |

## Что пишется в уроке

- `npm install react-router zustand @tanstack/react-query`;
- `src/main.tsx` — `HashRouter` и `QueryClientProvider`, `src/App.tsx` — карта маршрутов;
- `src/store/habits.ts` — привычки в Zustand с `persist` вместо `hooks/useLocalStorage.ts`;
- `src/store/auth.ts`, `src/api/auth.ts` — вход и обновление токена, как в песочнице урока 9.4;
- `src/components/Layout.tsx`, `RequireAuth.tsx`, ссылка на привычку в `HabitRow.tsx`;
- `src/pages/HabitsPage.tsx` (бывший `App.tsx`), `HabitPage.tsx`, `StatsPage.tsx`, `LoginPage.tsx`, `NotFoundPage.tsx`;
- `bestStreak` и `countDone` в `src/lib/habits.ts`, ещё три проверки в `check-streak.ts` (`node check-streak.ts` —
  семь `true`).

Адреса: `#/` — привычки, `#/habits/<id>` — одна привычка, `#/stats` — статистика, `#/login` — вход. Всё, кроме входа,
только для вошедших. Учебная учётная запись DummyJSON: `emilys` / `emilyspass`.

## Как запустить эталон

```
cd reference
npm install
npm run dev
```

Проверки: `npx tsc -b`, `npm run lint`, `npm run build`, `node check-streak.ts`.
