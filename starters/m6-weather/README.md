# Стартовый набор: «Погода» (уроки 6.4 и 6.10)

Приложение прогноза погоды на открытом API [Open-Meteo](https://open-meteo.com/) — без ключа и регистрации.
В уроке 6.4 появляются поиск города и погода сейчас, в уроке 6.10 — прогноз по дням, избранное и выкладка
на GitHub Pages через GitHub Actions. В модуле 7 тот же проект переедет на TypeScript.

## Что в папке

| Файл | Что это |
|---|---|
| `index.html`, `style.css` | разметка и оформление, готовы |
| `src/render.js` | готовые функции отрисовки: состояние, список городов, погода, избранное |
| `src/weather-codes.js` | что значат коды погоды WMO: `describeWeather(3)` → `{ text: "Пасмурно", icon: "☁️" }` |
| `src/main.js` | точка входа — ваш код |
| `package.json`, `package-lock.json`, `.gitignore` | Vite-проект, как в уроке 4.1 |
| `reference/` | эталон после урока 6.10. **Подсматривать после своей попытки** |

## Как запустить

```
npm install
npm run dev
```

## Что в эталоне

- `src/api.js` — запросы к Open-Meteo: `searchCities(name)` и `getForecast(latitude, longitude)`;
- `src/storage.js` — избранное и последний город в localStorage;
- `src/main.js` — состояние и обработчики;
- `check-api.js` — проверка `api.js` без браузера: `node check-api.js` печатает четыре `true`;
- `vite.config.js` — `base: "/weather/"` для GitHub Pages;
- `.github/workflows/deploy.yml` — сборка и выкладка после каждого `push` в `main`, как в уроке 4.4.

Open-Meteo бесплатен для некоммерческих проектов: до 10 000 запросов в день. Ссылка на него в подвале
обязательна — данные распространяются по лицензии CC BY 4.0.
