// Форма «Добавить город»: управляемые поля, проверка, отправка (урок 8.5)
import { useRef, useState } from "react";
import type { SubmitEvent } from "react";
import type { City } from "../types.ts";

type Props = {
  cities: City[];
  onAdd: (city: City) => void;
};

type FormValues = {
  name: string;
  note: string;
  visited: boolean;
};

const EMPTY: FormValues = { name: "", note: "", visited: false };

// Проверка названия: текст ошибки или пустая строка, если всё хорошо
function validateName(name: string, cities: City[]): string {
  const trimmed = name.trim();
  if (trimmed === "") {
    return "Введите название города";
  }
  if (trimmed.length < 2) {
    return "Слишком короткое название";
  }
  if (trimmed.length > 40) {
    return "Не длиннее 40 символов";
  }
  if (cities.some((city) => city.name.toLowerCase() === trimmed.toLowerCase())) {
    return "Этот город уже в списке";
  }
  return "";
}

export function CityForm({ cities, onAdd }: Props) {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [submitted, setSubmitted] = useState(false); // пробовали отправить — показываем ошибки
  const nameInput = useRef<HTMLInputElement>(null);

  const error = validateName(values.name, cities); // вычисляется при каждой отрисовке
  const showError = submitted && error !== "";

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // страница не перезагружается
    if (error) {
      setSubmitted(true);
      nameInput.current?.focus();
      return;
    }
    onAdd({
      id: crypto.randomUUID(),
      name: values.name.trim(),
      note: values.note.trim(),
      visited: values.visited,
    });
    setValues(EMPTY);
    setSubmitted(false);
    nameInput.current?.focus();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form__field">
        <label htmlFor="city-name">Город</label>
        <input
          id="city-name"
          className="form__input"
          ref={nameInput}
          value={values.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
          aria-invalid={showError}
          aria-describedby={showError ? "city-name-error" : undefined}
          autoComplete="off"
        />
        {showError && (
          <p className="form__error" id="city-name-error">
            {error}
          </p>
        )}
      </div>
      <div className="form__field">
        <label htmlFor="city-note">Заметка</label>
        <textarea
          id="city-note"
          className="form__input"
          rows={2}
          value={values.note}
          onChange={(event) => setValues({ ...values, note: event.target.value })}
        />
      </div>
      <label className="form__check">
        <input
          type="checkbox"
          checked={values.visited}
          onChange={(event) => setValues({ ...values, visited: event.target.checked })}
        />
        Уже посещён
      </label>
      <button className="button" type="submit">
        Добавить
      </button>
    </form>
  );
}
