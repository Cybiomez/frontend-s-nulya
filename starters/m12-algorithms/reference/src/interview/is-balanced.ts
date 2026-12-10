// Урок 12.7. Скобки через стек — эталон: O(n)
const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

export function isBalanced(text: string): boolean {
  const stack: string[] = []; // открытые и ещё не закрытые скобки
  for (const char of text) {
    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else if (char in pairs) {
      // закрывающая должна закрыть последнюю открытую — ту, что на вершине стека
      if (stack.pop() !== pairs[char]) return false;
    }
  }
  return stack.length === 0; // что-то осталось открытым — ошибка
}
