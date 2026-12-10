// Форма «Переименовать» на странице привычки — задача #2, урок 14.1.
// Та же проверка, что у новой привычки, только своё же название — не повтор
import { useState } from "react";
import type { KeyboardEvent, SubmitEvent } from "react";
import { validateName } from "../lib/habits.ts";
import type { Habit } from "../types.ts";
import styles from "./RenameForm.module.css";

type Props = {
  habit: Habit;
  habits: Habit[];
  onRename: (name: string) => void;
  onCancel: () => void;
};

export function RenameForm({ habit, habits, onRename, onCancel }: Props) {
  const [name, setName] = useState(habit.name);
  const [submitted, setSubmitted] = useState(false);

  const others = habits.filter((item) => item.id !== habit.id);
  const error = validateName(name, others);
  const showError = submitted && error !== "";

  // <form> и type="submit": сохраняет и кнопка, и Enter в поле
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (error) {
      setSubmitted(true);
      return;
    }
    onRename(name);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      onCancel();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="rename-habit">
        Название привычки
      </label>
      <div className={styles.row}>
        <input
          id="rename-habit"
          className={styles.input}
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-invalid={showError}
          aria-describedby={showError ? "rename-habit-error" : undefined}
          autoComplete="off"
          autoFocus // форма открылась по кнопке — сразу печатать, не искать поле
        />
        <button className={styles.save} type="submit">
          Сохранить
        </button>
        <button className={styles.cancel} type="button" onClick={onCancel}>
          Отмена
        </button>
      </div>
      {showError && (
        <p className={styles.error} id="rename-habit-error">
          {error}
        </p>
      )}
    </form>
  );
}
