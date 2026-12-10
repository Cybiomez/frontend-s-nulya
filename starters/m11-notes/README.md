# «Заметки» на Next.js (модуль 11)

Fullstack-приложение: страницы собирает сервер, заметки лежат в базе, формы работают через Server Actions.
Локально база — файл SQLite `notes.db`, на Vercel — Turso (тот же SQLite, только в облаке). В модуле 13 проект дорабатывается вместе с ИИ.

Проект создаётся мастером `create-next-app` в уроке 11.1. Из этой папки нужно только `start/` — файлы, которые копируются в новый проект.

## Что здесь

| Папка | Что это |
|---|---|
| `start/` | стартовый набор для урока 11.1: `lib/types.ts`, `lib/format.ts`, `lib/sample-notes.ts`, `app/globals.css` |
| `reference-11.1/` | эталон после урока 11.1: страницы, макет, динамический маршрут, `loading.tsx`, `not-found.tsx`, метаданные |
| `reference-11.3/` | эталон после уроков 11.2–11.3: кнопка «Скопировать ссылку», база, создание заметки через Server Action, кэш, `GET /api/notes` |
| `reference/` | эталон после урока 11.5 — готовый проект: правка, удаление, проверка zod, `useOptimistic`, тесты, CI |

Урок 11.4 (выкладка на Vercel и база Turso) код не меняет — только настройки на Vercel.

## Что добавляется по урокам

| Урок | Что появляется в проекте |
|---|---|
| 11.1 | проект мастером, `app/layout.tsx`, главная, `/about`, `/notes/[id]` с `loading.tsx`, `app/not-found.tsx`, `generateMetadata`, Prettier |
| 11.2 | `components/CopyLinkButton.tsx` — первый клиентский компонент |
| 11.3 | `lib/db.ts`, `lib/notes.ts`, `app/actions.ts`, `/notes/new`, погода с `"use cache"` на `/about`, `app/api/notes/route.ts`, `.env.example` |
| 11.4 | Vercel, база Turso из Vercel Marketplace, переменные `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `NOTES_API_TOKEN` |
| 11.5 | `/notes/[id]/edit`, удаление, `lib/note-schema.ts` (zod), `components/NoteForm.tsx`, `components/NoteList.tsx`, Vitest, Playwright, `.github/workflows/ci.yml` |

## Пакеты

```
npx create-next-app@latest notes       # урок 11.1, ответы мастеру — в уроке
npm install -D prettier eslint-config-prettier
npm install @libsql/client server-only # урок 11.3
npm install zod                        # урок 11.5
npm install -D vitest @playwright/test @types/node@latest
```

## Команды эталона

```
cd reference
npm install
npm run dev            # http://localhost:3000, база — файл notes.db
npm test               # Vitest; база в памяти
npx playwright install chromium   # один раз
npm run e2e            # сборка, запуск и сценарий в браузере; база — e2e.db
npm run lint && npm run typecheck
```

Переменные окружения — в `.env.example`: скопируйте его в `.env.local`.

Подсматривать в эталоны — после своей попытки.
