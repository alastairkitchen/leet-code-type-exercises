function twoSum(numbers: number[], target: number): number[] {
  const indices = new Map<number, number>();

  for (let index = 0; index < numbers.length; index += 1) {
    const complement = target - numbers[index];
    const matchingIndex = indices.get(complement);

    if (matchingIndex !== undefined) {
      return [matchingIndex, index];
    }

    indices.set(numbers[index], index);
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
