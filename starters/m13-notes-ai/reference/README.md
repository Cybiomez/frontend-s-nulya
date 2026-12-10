# Заметки

Проект модулей 11 и 13 учебника «Фронтенд с нуля»: Next.js, серверные компоненты, Server Actions, база Turso
(локально — файл SQLite). Модуль 13 добавил время чтения, поиск, теги и скачивание в Markdown — вместе с ИИ.
Правила для ИИ-ассистентов — `AGENTS.md`.

```
npm install
npm run dev        # http://localhost:3000, база — файл notes.db
npm test           # Vitest
npm run e2e        # Playwright: сборка, запуск и сценарии в браузере
npm run lint && npm run typecheck
```

Переменные окружения — в `.env.example`. На Vercel `TURSO_DATABASE_URL` и `TURSO_AUTH_TOKEN` задаёт интеграция Turso.
Столбец `tags` в базе из модуля 11 добавляется сам при первом запросе (`ensureSchema` в `lib/db.ts`).
