# «Заметки» с ИИ (модуль 13)

Проект модуля 11 — «Заметки» на Next.js — дорабатывается вместе с ИИ: время чтения, поиск, теги, скачивание в Markdown.
Своего стартового набора нет: работа идёт в вашем проекте `notes` из урока 11.5. Не доделали его — возьмите
`starters/m11-notes/reference`.

## Что здесь

| Папка | Что это |
|---|---|
| `review-13.3/` | нарочно плохой код от ИИ для урока 13.3: экспорт в Markdown и показ текста как Markdown. Только для учебной ветки |
| `reference/` | эталон после урока 13.6 — готовый проект: всё из модуля 11 плюс доработки модуля 13 |

## Что добавляется по урокам

| Урок | Что появляется в проекте |
|---|---|
| 13.1 | `readingTime` и `plural` в `lib/format.ts` с тестами; на странице заметки — «120 слов · 1 мин чтения» |
| 13.2 | свои правила в `AGENTS.md`; `lib/search.ts` (`normalize`, `matchesQuery`) с тестами; поле поиска на главной (`?q=…`) |
| 13.3 | `REVIEW.md` — чек-лист ревью, ссылка на него в `AGENTS.md`. Сам разбор `review-13.3/` — в отдельной ветке, она удаляется |
| 13.4 | `lib/tags.ts` — сначала `lib/tags.test.ts`, потом код; регрессия «ё и е» в `lib/search.test.ts` |
| 13.6 | теги: столбец `tags` и миграция в `lib/db.ts`, поле в форме и в zod, `components/TagList.tsx`, фильтр `?tag=…`; `filterNotes`, `countTags`, `searchHref`; скачивание: `lib/markdown.ts`, `app/notes/[id]/export/route.ts`, `app/export/route.ts`; тест миграции `lib/db.test.ts`; второй сценарий Playwright |

## Команды эталона

```
cd reference
npm install
npm run dev            # http://localhost:3000, база — файл notes.db
npx vitest run         # тесты один раз; база в памяти
npx playwright install chromium   # один раз
npm run e2e            # сборка, запуск и два сценария в браузере; база — e2e.db
npm run lint && npm run typecheck
```

Подсматривать в эталон — после своей попытки.
