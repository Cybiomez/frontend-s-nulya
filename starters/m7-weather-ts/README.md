# Стартовый набор: «Погода» на TypeScript (урок 7.7)

«Погода» из урока 6.10 переезжает на TypeScript: типы мест и ответа Open-Meteo, проверка ответов, модули
по обязанностям и отрисовка из состояния (урок 7.5), ESLint и Prettier (урок 7.6), выкладка на GitHub Pages
с проверкой перед сборкой.

## Что в папке

| Файл                                                                 | Что это                                                                               |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `package.json`, `package-lock.json`                                  | TypeScript 6, Vite, ESLint, Prettier; команды `dev`, `build`, `lint`, `format`        |
| `tsconfig.json`, `eslint.config.js`, `.prettierrc`, `.gitattributes` | настройки из уроков 7.1 и 7.6                                                         |
| `vite.config.js`                                                     | `base: "/weather-ts/"` для GitHub Pages                                               |
| `.github/workflows/deploy.yml`                                       | выкладка из урока 6.10; шаг линтера добавляется в уроке 7.7                            |
| `index.html`, `style.css`                                            | разметка и оформление из 6.10, скрипт — `/src/main.ts`                                 |
| `src/ui.ts`                                                          | готовая отрисовка: `render(state)` и `setupUi(handlers)`                              |
| `src/weather-codes.ts`                                               | что значат коды погоды WMO: `describeWeather(3)` → `{ text: "Пасмурно", icon: "☁️" }` |
| `reference/`                                                         | эталон после урока 7.7. **Подсматривать после своей попытки**                         |

Остальное — `types.ts`, `api.ts`, `storage.ts`, `state.ts`, `main.ts` и `check-api.ts` — ученик переносит
из своего проекта 6.10 и песочницы `ts-start`.

## Как запустить

```
npm install
npm run dev
```

До урока 7.7 `npx tsc --noEmit` сообщает, что нет `src/types.ts`, — с этого урок и начинается.
В эталоне: `node check-api.ts` — проверка `api.ts` без браузера, четыре `true`.
