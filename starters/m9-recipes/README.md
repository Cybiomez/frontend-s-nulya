# Песочница «Рецепты» (уроки 9.1–9.4)

Маленькое приложение на React к учебному серверу DummyJSON (`https://dummyjson.com/recipes`): список рецептов,
страница рецепта, избранное, оценка, вход. На нём в модуле 9 по очереди появляются маршруты, общее хранилище,
кэш запросов и вход.

## Что в папке

| Файл                                                                | Что это                                                                          |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `package.json`, `tsconfig*.json`, `eslint.config.js`, `.prettierrc` | проект React + TypeScript, как после урока 8.1                                   |
| `src/index.css`                                                     | готовое оформление всех страниц модуля                                           |
| `src/types.ts`                                                      | типы ответов DummyJSON: рецепты и пользователь (вход — урок 9.4)                 |
| `src/api.ts`                                                        | запросы к рецептам: `getRecipes(tag)`, `getRecipe(id)`, `rateRecipe(id, rating)` |
| `src/hooks/useFetch.ts`                                             | свой хук загрузки из урока 8.6 — до урока 9.3                                    |
| `src/components/RecipeCard.tsx`                                     | карточка рецепта                                                                 |
| `src/App.tsx`                                                       | заготовка: одна страница со списком                                              |
| `reference/`                                                        | эталон после урока 9.4. **Подсматривать после своей попытки**                    |

## Что появляется по урокам

- 9.1 — `react-router`: `main.tsx` с `BrowserRouter`, карта маршрутов в `App.tsx`, `components/Layout.tsx`,
  страницы в `src/pages/`: главная, все рецепты (`?tag=`), рецепт `/recipes/:id`, 404;
- 9.2 — `zustand`: избранное в `src/store/favorites.ts`, `FavoriteButton.tsx`, `pages/FavoritesPage.tsx`;
- 9.3 — `@tanstack/react-query`: `useQuery` вместо `useFetch`, оценка рецепта `RateRecipe.tsx` через `useMutation`;
- 9.4 — вход: `src/store/auth.ts`, вход и обновление токена в `src/api.ts`, `RequireAuth.tsx`,
  `pages/LoginPage.tsx`, `pages/ProfilePage.tsx`.

Учебная учётная запись DummyJSON (из их документации): логин `emilys`, пароль `emilyspass`. Сервер ненастоящий:
оценки и прочие изменения он только изображает и не сохраняет.

## Как запустить

```
npm install
npm run dev
```

Проверки: `npx tsc -b`, `npm run lint`, `npm run build`.
