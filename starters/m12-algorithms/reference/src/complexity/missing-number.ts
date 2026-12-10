// Урок 12.4. Какого числа от 1 до n не хватает? Эталон: O(n), один проход
// missingNumber([3, 1, 4]) → 2 (здесь n = 4)
export function missingNumber(nums: number[]): number {
  const n = nums.length + 1; // одного числа не хватает, значит, всего их n
  let sum = (n * (n + 1)) / 2; // сумма 1 + 2 + … + n — формула вместо цикла, O(1)
  for (const num of nums) sum -= num; // вычитаем всё, что есть, — остаётся пропущенное
  return sum;
}
