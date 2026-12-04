// Maximum sum of any subarray of size 3.

function maxSumOfThree(nums: number[]): number {
  let left = 0;
  let right = 2;
  let highestTotal = 0;

  while (right <= nums.length - 2 || right === nums.length - 1) {
    const total = nums[left] + nums[left + 1] + nums[left + 2];

    if (highestTotal === 0) {
      highestTotal = total;
    }

    if (total > highestTotal) {
      highestTotal = total;
    }

    left = left + 1;
    right = right + 1;
  }

  return highestTotal;
}

console.log(maxSumOfThree([2, 1, 5, 1, 3, 2])); // 9  (5 + 1 + 3)
console.log(maxSumOfThree([1, 9, -1, -2, 7])); // 9  (1 + 9 + -1)
console.log(maxSumOfThree([4, 2, 1])); // 7  (4 + 2 + 1)
console.log(maxSumOfThree([5, 10])); // 0  (fewer than 3 numbers)
console.log(maxSumOfThree([5, 10, 100, 2, 5, 6, 10000, 200]));

// Maximum sum of any subarray of size N.

function maxSumOfN(nums: number[], n: number): number {
  let left = 0;
  let right = n - 1;
  let highestTotal = 0;

  while (right <= nums.length - 1 || right === nums.length - 1) {
    let total = 0;
    for (let i = 0; i < n; i++) {
      total = total + nums[left + i];
    }

    if (highestTotal === 0) {
      highestTotal = total;
    }

    if (total > highestTotal) {
      highestTotal = total;
    }

    left = left + 1;
    right = right + 1;
  }

  return highestTotal;
}

console.log(maxSumOfN([2, 1, 5, 1, 3, 2], 3));
console.log(maxSumOfN([1, 9, -1, -2, 7], 3));
console.log(maxSumOfN([4, 2, 1], 3));
console.log(maxSumOfN([5, 10], 3));
console.log(maxSumOfN([5, 10, 100, 2, 5, 6, 10000, 200], 8)); // " "     (a space is a character too)
