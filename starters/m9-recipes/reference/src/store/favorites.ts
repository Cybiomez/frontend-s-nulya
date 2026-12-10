// Избранное — общее состояние: его видят шапка (счётчик), карточки, страница рецепта и «Избранное».
// Урок 9.2: вместо проброса пропсов и контекста — хранилище Zustand
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RecipeSummary } from "../types.ts";

// Что нужно, чтобы показать рецепт в избранном без запроса к серверу
export type Favorite = Pick<RecipeSummary, "id" | "name" | "image">;

type FavoritesState = {
  items: Favorite[];
  toggle: (recipe: Favorite) => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      items: [],
      // Новый массив вместо изменённого — как с useState, урок 8.4
      toggle: (recipe) =>
        set((state) => ({
          items: state.items.some((item) => item.id === recipe.id)
            ? state.items.filter((item) => item.id !== recipe.id)
            : [...state.items, { id: recipe.id, name: recipe.name, image: recipe.image }],
        })),
    }),
    { name: "recipes:favorites" },
  ),
);
