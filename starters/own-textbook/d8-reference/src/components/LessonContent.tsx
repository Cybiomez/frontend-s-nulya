// Текст урока — готовый HTML с сервера учебника. Галочки «Готово, когда» внутри него
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";

type Props = {
  html: string;
  checks: boolean[]; // сохранённые галочки по порядку
  onChecksChange: (checks: boolean[]) => void;
};

const BOXES = ".task-list-item input[type=checkbox]";

export function LessonContent({ html, checks, onChecksChange }: Props) {
  const article = useRef<HTMLElement>(null);

  // Галочки в HTML урока создал не React, а браузер из строки html. Управлять ими через value
  // и checked React не может — расставляем отметки руками, после отрисовки, как в модуле 5
  useEffect(() => {
    const boxes = article.current?.querySelectorAll<HTMLInputElement>(BOXES) ?? [];
    boxes.forEach((box, index) => {
      box.checked = checks[index] === true;
    });
  }, [html, checks]);

  // onChange React вызывает только для своих полей, а click всплывает от любого элемента
  function handleClick(event: MouseEvent<HTMLElement>) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.matches(BOXES)) {
      return;
    }
    const boxes = [...event.currentTarget.querySelectorAll<HTMLInputElement>(BOXES)];
    onChecksChange(boxes.map((box) => box.checked));
  }

  return (
    <article
      className="content"
      ref={article}
      onClick={handleClick}
      // HTML урока — из своих данных, которым мы доверяем: его собирает сборщик учебника из наших заметок.
      // Текст, который вводят люди, так вставлять нельзя: урок 5.6, XSS
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
