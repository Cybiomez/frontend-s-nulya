# Заметки

Проект модуля 11 учебника «Фронтенд с нуля»: Next.js, серверные компоненты, Server Actions, база Turso (локально — файл SQLite).

```
npm install
npm run dev        # http://localhost:3000, база — файл notes.db
npm test           # Vitest
npm run e2e        # Playwright: сборка, запуск и сценарий в браузере
npm run lint && npm run typecheck
```

Переменные окружения — в `.env.example`. На Vercel `TURSO_DATABASE_URL` и `TURSO_AUTH_TOKEN` задаёт интеграция Turso.
