// Кнопка «Скопировать ссылку» — урок 11.2.
// Клиентский компонент: состояние, обработчик нажатия и буфер обмена есть только в браузере
"use client";

import { useState } from "react";

export function CopyLinkButton({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    // window и navigator существуют только в браузере — на сервере их нет
    await navigator.clipboard.writeText(window.location.origin + path);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded px-4 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
    >
      {copied ? "Скопировано ✓" : "Скопировать ссылку"}
    </button>
  );
}
