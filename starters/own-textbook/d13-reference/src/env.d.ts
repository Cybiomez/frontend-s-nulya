// Типы переменных окружения из .env — урок 10.Д, как в 10.5
interface ImportMetaEnv {
  readonly VITE_API_BASE: string; // адрес API учебника, без косой черты в конце
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
