// Урок 12.5. Частоты слов в тексте. Эталон
// countWords("Мама мыла раму, раму мыла мама.") → Map { "мама" → 2, "мыла" → 2, "раму" → 2 }
export function countWords(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  // \p{L} — любая буква любого алфавита, \p{N} — цифра; флаг u включает такие классы
  const words = text.toLowerCase().split(/[^\p{L}\p{N}]+/u);
  for (const word of words) {
    if (word === "") continue; // split оставляет пустые строки по краям
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

// topWords("б а б в а б", 2) → ["б", "а"]
export function topWords(text: string, k: number): string[] {
  // sort устойчивый: при равной частоте слова остаются в порядке Map, то есть первого появления
  return [...countWords(text)]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([word]) => word);
}
