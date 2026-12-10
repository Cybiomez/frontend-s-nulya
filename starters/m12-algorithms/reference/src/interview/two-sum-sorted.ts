// Урок 12.7. Два указателя — эталон: O(n), O(1) памяти
export function twoSumSorted(nums: number[], target: number): [number, number] | null {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    // мало — сдвигаем левый указатель к числам побольше, много — правый к числам поменьше
    if (sum < target) left++;
    else right--;
  }
  return null;
}
