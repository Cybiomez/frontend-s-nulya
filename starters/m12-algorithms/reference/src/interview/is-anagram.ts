// Урок 12.7. Частоты через Map — эталон: O(n + m)
function letters(text: string): string {
  return text.toLowerCase().replaceAll(" ", "");
}

export function isAnagram(a: string, b: string): boolean {
  const first = letters(a);
  const second = letters(b);
  if (first.length !== second.length) return false;

  const counts = new Map<string, number>();
  for (const char of first) counts.set(char, (counts.get(char) ?? 0) + 1); // плюс за каждую букву первой строки
  for (const char of second) {
    const left = counts.get(char) ?? 0;
    if (left === 0) return false; // такой буквы не было или она уже кончилась
    counts.set(char, left - 1); // минус за каждую букву второй
  }
  return true;
}
