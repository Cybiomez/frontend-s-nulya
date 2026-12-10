// Типы трекера. Привычка — простые данные: так её можно сохранить в JSON (урок 7.5)
export type Habit = {
  id: string;
  name: string;
  days: string[]; // отмеченные дни: "2026-12-03"
};

// Пользователь DummyJSON: GET auth/me — урок 9.4
export type User = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  image: string;
};

// POST auth/login: пользователь и два токена
export type LoginResponse = User & {
  accessToken: string;
  refreshToken: string;
};

// POST auth/refresh: новая пара токенов
export type Tokens = {
  accessToken: string;
  refreshToken: string;
};
