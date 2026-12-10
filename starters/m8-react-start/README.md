# Песочница React: «Мои города» (уроки 8.1–8.7)

Проект `react-start` ученик создаёт сам мастером Vite в уроке 8.1 (`npm create vite@latest react-start`,
React → TypeScript → ESLint). Здесь — то, что к нему добавляется по ходу модуля, и эталон.

## Что в папке

| Файл         | Что это                                                                        |
| ------------ | ------------------------------------------------------------------------------ |
| `index.css`  | урок 8.2: оформление песочницы. Положить в `src` вместо `index.css` из мастера |
| `reference/` | проект после урока 8.7. **Подсматривать после своей попытки**                  |

## Что в эталоне

- `eslint.config.js`, `.prettierrc`, `.gitattributes`, `"strict": true` в `tsconfig.app.json` — урок 8.1: мастер
  ставит ESLint и TypeScript 6.0, Prettier добавляется, как в уроке 7.6;
- `src/components/Header.tsx`, `Footer.tsx`, `CityList.tsx` — урок 8.2: страница из компонентов;
- `src/types.ts`, `src/data.ts`, `CityCard.tsx`, `Section.tsx` — урок 8.3: пропсы, `children`, списки и `key`;
- `src/App.tsx`, `Summary.tsx` — урок 8.4: состояние, события, подъём состояния;
- `CityForm.tsx` — урок 8.5: управляемые поля, проверка, `useRef`;
- `src/api.ts`, `src/hooks/useFetch.ts`, `WeatherPanel.tsx`, таймер в `Footer.tsx` — урок 8.6: эффекты, уборка,
  отмена запросов, свой хук. `api.ts` — из песочницы `ts-start` урока 7.5 плюс `signal` и `getWeather`;
- `CityCard.module.css`, `clsx`, Tailwind в `Summary.tsx` и `vite.config.ts` — урок 8.7.

## Как запустить

```
cd reference
npm install
npm run dev
```

Проверки: `npx tsc -b`, `npm run lint`, `npm run build`. В шаблоне React `npx tsc --noEmit` ничего не проверяет —
почему, сказано в уроке 8.1.
