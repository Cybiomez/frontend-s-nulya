# Заметки — правила для ИИ-ассистентов

Учебный проект: личные заметки. Next.js (App Router, серверные компоненты, Server Actions), TypeScript,
Tailwind CSS, база SQLite через `@libsql/client` (локально — файл `notes.db`, на Vercel — Turso), zod,
Vitest, Playwright. Работаю на Windows, в PowerShell.

## Команды

- `npm run dev` — сайт на http://localhost:3000
- `npx vitest run` — все тесты один раз; `npx vitest run lib/search` — один файл
- `npm run lint` и `npm run typecheck` — после каждой правки
- `npm run e2e` — сценарий в браузере, долго: перед pull request

## Где что лежит

- `lib/db.ts` — подключение к базе и схема таблицы (`ensureSchema`)
- `lib/notes.ts` — все SQL-запросы, больше нигде SQL нет
- `lib/note-schema.ts` — проверка ввода (zod)
- `lib/*.ts` — чистые функции: поиск, теги, Markdown, форматирование. Тест — рядом, `*.test.ts`
- `app/actions.ts` — Server Actions; `app/**/route.ts` — обработчики маршрутов
- `components/` — компоненты; `"use client"` — только где нужны состояние или обработчики

## Правила

- SQL — только в `lib/notes.ts`, значения — через `?`. Склеивать запрос из строк нельзя.
- Ввод проверяется на сервере через zod, даже если форма проверяет сама.
- Новые зависимости (`npm install …`) — только после моего согласия. Сначала скажи, зачем пакет и нельзя ли без него.
- Тесты не менять, чтобы они прошли. Падает тест — чини код или объясни, почему неверен тест, и жди ответа.
- Новая функция в `lib/` — вместе с тестами.
- Ошибки не глотать: никаких пустых `catch`. Не знаешь, что делать с ошибкой, — пусть летит дальше.
- Секреты — только в `.env.local`. В коде, тестах и `.env.example` — никогда.
- HTML из ввода пользователя не вставлять (`dangerouslySetInnerHTML` — нельзя).
- Тексты интерфейса и комментарии — по-русски.
- Не коммить и не пушь — это делаю я.

## Как работать

1. Сначала план: какие файлы поменяются и как проверить. Код — после моего «да».
2. Маленькими шагами: один шаг — одна правка и проверка (`lint`, `typecheck`, тесты).
3. Не уверен, как устроен API Next.js этой версии, — прочитай документацию в `node_modules/next/dist/docs/`.
4. Перед тем как сказать «готово» — пройди по `REVIEW.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
