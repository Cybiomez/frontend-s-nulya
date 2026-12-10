// Форма «Новая привычка»: управляемое поле и проверка, как в уроке 8.5
import { useState } from "react";
import type { SubmitEvent } from "react";
import { validateName } from "../lib/habits.ts";
import type { Habit } from "../types.ts";
import styles from "./HabitForm.module.css";

type Props = {
  habits: Habit[];
  onAdd: (name: string) => void;
};

export function HabitForm({ habits, onAdd }: Props) {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const error = validateName(name, habits);
  const showError = submitted && error !== "";

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (error) {
      setSubmitted(true);
      return;
    }
    onAdd(name);
    setName("");
    setSubmitted(false);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="habit-name">
        Новая привычка
      </label>
      <div className={styles.row}>
        <input
          id="habit-name"
          className={styles.input}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Например, зарядка"
          aria-invalid={showError}
          aria-describedby={showError ? "habit-name-error" : undefined}
          autoComplete="off"
        />
        <button className={styles.button} type="submit">
          Добавить
        </button>
      </div>
      {showError && (
        <p className={styles.error} id="habit-name-error">
          {error}
        </p>
      )}
    </form>
  );
}
