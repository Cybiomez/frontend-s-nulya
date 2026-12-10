// Урок 12.4. Есть ли в массиве повторы?
// hasDuplicates([3, 1, 4, 1, 5]) → true, hasDuplicates([3, 1, 4]) → false
//
// Решение ниже верное, но медленное: каждый элемент сравнивается с каждым — O(n²).
// Задание: перепишите за O(n log n). Отсортируйте копию массива — одинаковые числа окажутся рядом.
// Исходный массив менять нельзя: его передали вам, а не отдали.
export function hasDuplicates(items: number[]): boolean {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      if (items[i] === items[j]) return true;
    }
  }
  return false;
}
