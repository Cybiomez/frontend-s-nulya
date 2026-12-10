// Типы трекера. Привычка — простые данные: так её можно сохранить в JSON (урок 7.5)
export type Habit = {
  id: string;
  name: string;
  days: string[]; // отмеченные дни: "2026-12-03"
};
