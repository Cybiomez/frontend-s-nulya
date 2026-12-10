# Песочница алгоритмов (модуль 12)

Задачи к урокам 12.4–12.7 с готовыми тестами Vitest. Тесты уже написаны — ваше дело сделать их зелёными.
Скопируйте всю папку к себе, например в `C:\Users\<имя>\projects\algorithms`, откройте её в VS Code.

```
npm install
npm test               # все задачи; Vitest ждёт изменений и перезапускает тесты, выход — q
npm test complexity    # только задачи одного урока: complexity, collections, recursion, interview
npm run bench          # урок 12.4: как растёт время hasDuplicates при удвоении n
npm run lint           # ESLint и Prettier
npm run typecheck      # проверка типов TypeScript
```

В начале почти всё красное — так и задумано. Откройте файл задачи, прочитайте условие в комментарии сверху и пишите решение. Сохранили — тесты перезапустились.

## Задачи по урокам

| Папка              | Урок                        | Задачи                                                                                                    |
| ------------------ | --------------------------- | --------------------------------------------------------------------------------------------------------- |
| `src/complexity/`  | 12.4 Сложность алгоритмов   | `hasDuplicates`, `missingNumber` — решения верные, но медленные: ускорить                                 |
| `src/collections/` | 12.5 Массивы, Map и Set     | `unique`, `intersection` (ускорить), `countWords` и `topWords`, `groupBy`                                 |
| `src/recursion/`   | 12.6 Рекурсия и деревья     | `countCategories`, `maxDepth`, `findPath`, `countCategoriesIterative` — на дереве из `catalog.ts`         |
| `src/interview/`   | 12.7 Задачи с собеседований | `twoSumSorted`, `isAnagram`, `isBalanced`, `binarySearch`, `debounce`, `throttle`, `deepClone`, `flatten` |

## Эталон

`reference/src/` — решения всех задач с теми же тестами. Подглядывать — после своей попытки.

```
npm run test:reference   # эталон: все тесты зелёные
```

Импорты в проекте — с расширением `.ts` (`import { measure } from "./measure.ts"`): так Node запускает TypeScript сам, без сборки (`npm run bench`). Сборки здесь нет — это песочница, а не сайт.
