// Типы переменных окружения: какие VITE_… есть в .env-файлах — урок 10.5.
// Без этого import.meta.env.VITE_API_URL для TypeScript — неизвестное поле
interface ImportMetaEnv {
  readonly VITE_API_URL: string; // адрес сервера входа
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
