"use client";

import { marked } from "marked";

// Красиво показывает текст заметки: заголовки, списки, ссылки, жирный текст
export function MarkdownPreview({ text }: { text: string }) {
  const html = marked.parse(text) as string;
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
