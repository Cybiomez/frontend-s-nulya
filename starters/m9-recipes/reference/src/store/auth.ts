// Кто вошёл: токены и пользователь. Общее хранилище Zustand — урок 9.2, вход — урок 9.4.
// persist сохраняет состояние в localStorage: после перезагрузки вход не теряется
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LoginResponse, Tokens, User } from "../types.ts";

type AuthState = {
  accessToken: string | null; // null — не вошли
  refreshToken: string | null;
  user: User | null;
  signIn: (data: LoginResponse) => void;
  setTokens: (tokens: Tokens) => void;
  logout: () => void;
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      signIn: ({ accessToken, refreshToken, ...user }) => set({ accessToken, refreshToken, user }),
      setTokens: ({ accessToken, refreshToken }) => set({ accessToken, refreshToken }),
      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    { name: "recipes:auth" },
  ),
);
