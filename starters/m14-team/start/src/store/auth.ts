// Кто вошёл: токены и пользователь. Как в песочнице урока 9.4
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
      signIn: ({ accessToken, refreshToken, id, username, firstName, lastName, image }) =>
        set({ accessToken, refreshToken, user: { id, username, firstName, lastName, image } }),
      setTokens: ({ accessToken, refreshToken }) => set({ accessToken, refreshToken }),
      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    { name: "habits:auth" },
  ),
);
