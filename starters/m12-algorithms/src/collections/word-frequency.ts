// Урок 12.5. Частоты слов в тексте.
// Слово — подряд идущие буквы и цифры, всё остальное — разделители. Регистр не важен.
//
// countWords("Мама мыла раму, раму мыла мама.")
//   → Map { "мама" → 2, "мыла" → 2, "раму" → 2 }
export function countWords(text: string): Map<string, number> {
  throw new Error("Не решено: напишите countWords — урок 12.5");
}

// k самых частых слов, от частого к редкому. При равной частоте — в порядке первого появления.
// topWords("б а б в а б", 2) → ["б", "а"]
export function topWords(text: string, k: number): string[] {
  throw new Error("Не решено: напишите topWords — урок 12.5");
}
