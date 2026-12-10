// Оценка рецепта — мутация TanStack Query, урок 9.3
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rateRecipe } from "../api.ts";
import type { Recipe } from "../types.ts";

export function RateRecipe({ id }: { id: string }) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (rating: number) => rateRecipe(id, rating),
    // Сервер ответил обновлённым рецептом — кладём его в кэш: страница перерисуется без нового запроса
    onSuccess: (updated: Recipe) => {
      queryClient.setQueryData(["recipe", id], updated);
    },
  });

  return (
    <div className="rate">
      <span>Ваша оценка:</span>
      {[1, 2, 3, 4, 5].map((stars) => (
        <button
          key={stars}
          className="rate__star"
          type="button"
          disabled={mutation.isPending}
          onClick={() => mutation.mutate(stars)}
        >
          {stars}★
        </button>
      ))}
      {mutation.isPending && <span>Отправляем…</span>}
      {mutation.isError && <span className="error">{mutation.error.message}</span>}
      {mutation.isSuccess && <span>Спасибо! Оценка {mutation.data.rating}</span>}
    </div>
  );
}
