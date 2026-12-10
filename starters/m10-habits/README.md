# «Трекер привычек» с тестами, CI и автовыкладкой (модуль 10)

Продолжение проекта из урока 9.5. Нового стартового кода нет: модуль 10 работает с вашим проектом `habits`.
Своего проекта нет — скопируйте `starters/m9-habits/reference` в папку `habits` и выложите его по уроку 9.5.

## Что добавляется по урокам

| Урок | Что появляется в проекте |
|---|---|
| 10.1 | Vitest: `src/lib/habits.test.ts`, `src/lib/dates.test.ts`, скрипты `test` и `coverage`; `check-streak.ts` удаляется |
| 10.2 | jsdom и Testing Library: `src/test/setup.ts`, тесты формы, главной, входа (`vi.mock`), запросов (`vi.stubGlobal("fetch")`) и хранилища |
| 10.3 | Playwright: `playwright.config.ts`, `e2e/habits.spec.ts` — вход → привычка → отметка, ответы DummyJSON подставляет сам тест |
| 10.4 | ленивые страницы в `src/App.tsx`, `Suspense` в `Layout.tsx`, карта сборки `npm run analyze` |
| 10.5 | адрес сервера в `.env` (`VITE_API_URL`), типы — `src/env.d.ts` |
| 10.6 | `.github/workflows/ci.yml` вместо `deploy.yml`: линтер, тесты, Playwright, выкладка на Pages; `base` для Vercel |

## Пакеты

```
npm install -D vitest @vitest/coverage-v8
npm install -D jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom
npm init playwright@latest
npm install -D rollup-plugin-visualizer
```

## Команды эталона

```
cd reference
npm install
npm test              # Vitest в режиме наблюдения; на сервере CI — один прогон
npm run coverage      # покрытие, отчёт — coverage/index.html
npx playwright install chromium   # один раз: браузер для Playwright
npm run e2e           # сценарий в браузере; отчёт — npx playwright show-report
npm run analyze       # карта сборки dist/stats.html
npm run build && npm run preview
```

Проверки перед коммитом: `npm run lint`, `npx tsc -b`, `npm test`, `npm run e2e`.

Учебная учётная запись DummyJSON: `emilys` / `emilyspass`. Тест Playwright на сервер DummyJSON не ходит:
ответы входа подставляет `page.route`.

`reference/` — эталон после урока 10.6. **Подсматривать после своей попытки.**
