/*
=========================================================
Module 3 - Section 3.3: Reversal and Rotation
=========================================================

Topics:
1. Reverse an array in place
2. Reverse a specific range
3. Rotate an array to the right by k positions
4. Check whether one string is a rotation of another
5. Reverse words in a sentence

=========================================================
1. REVERSE AN ARRAY IN PLACE
=========================================================

Approach:
- Use two pointers: left and right.
- Swap the elements at both pointers.
- Move left forward and right backward.
- Stop when left >= right.

Time Complexity: O(n)
Space Complexity: O(1)
*/

function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];

    left++;
    right--;
  }

  return arr;
}

// Example:
console.log("1. Reverse Array");

const array1 = [10, 20, 30, 40, 50];

console.log(reverseArray(array1));
// Output: [50, 40, 30, 20, 10]


/*
=========================================================
2. REVERSE A SPECIFIC RANGE
=========================================================

Parameters:
- arr: Original array
- left: Starting index
- right: Ending index (inclusive)

Approach:
- Swap elements from both ends.
- Move pointers towards the middle.

Time Complexity: O(right - left)
Space Complexity: O(1)

This helper function is used in array rotation.
*/

function reverseRange(arr, left, right) {
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];

    left++;
    right--;
  }

  return arr;
}

// Example:
console.log("\n2. Reverse Specific Range");

const array2 = [10, 20, 30, 40, 50, 60];

reverseRange(array2, 1, 4);

console.log(array2);
// Output: [10, 50, 40, 30, 20, 60]


/*
=========================================================
3. ROTATE ARRAY TO THE RIGHT BY K POSITIONS
=========================================================

Example:
Input:  [1, 2, 3, 4, 5, 6, 7]
k = 3

Output: [5, 6, 7, 1, 2, 3, 4]

Approach: Three Reversals

Step 1: Reverse the entire array.
Step 2: Reverse the first k elements.
Step 3: Reverse the remaining elements.

Before rotation:
[1, 2, 3, 4, 5, 6, 7]

After Step 1:
[7, 6, 5, 4, 3, 2, 1]

After Step 2:
[5, 6, 7, 4, 3, 2, 1]

After Step 3:
[5, 6, 7, 1, 2, 3, 4]

Why normalize k?
If k is greater than the array length, complete
cycles do not change the array.

Example:
7 % 5 = 2

So rotating 7 times is equivalent to rotating 2 times.

The normalization below also supports negative k:
A negative k rotates the array to the left.

Time Complexity: O(n)
Space Complexity: O(1)
*/

function rotateRight(nums, k) {
  const n = nums.length;

  // Handle an empty array.
  if (n === 0) {
    return nums;
  }

  // Normalize k to handle large and negative rotations.
  k = ((k % n) + n) % n;

  // Step 1: Reverse the entire array.
  reverseRange(nums, 0, n - 1);

  // Step 2: Reverse the first k elements.
  reverseRange(nums, 0, k - 1);

  // Step 3: Reverse the remaining elements.
  reverseRange(nums, k, n - 1);

  return nums;
}

// Examples:
console.log("\n3. Rotate Array Right");

console.log(rotateRight([1, 2, 3, 4, 5, 6, 7], 3));
// Output: [5, 6, 7, 1, 2, 3, 4]

console.log(rotateRight([-1, -100, 3, 99], 2));
// Output: [3, 99, -1, -100]

console.log(rotateRight([1, 2], 5));
// Output: [2, 1]

console.log(rotateRight([1, 2, 3], 0));
// Output: [1, 2, 3]

console.log(rotateRight([1, 2, 3], -1));
// Output: [2, 3, 1]

console.log(rotateRight([9], 100));
// Output: [9]

console.log(rotateRight([], 5));
// Output: []


/*
=========================================================
4. CHECK WHETHER ONE STRING IS A ROTATION OF ANOTHER
=========================================================

Example:
s = "abcd"
t = "cdab"

Approach:
1. Both strings must have equal lengths.
2. Concatenate s with itself.
3. Check whether t exists inside the concatenated string.

"abcd" + "abcd" = "abcdabcd"

"cdab" exists inside "abcdabcd".

Time Complexity: O(n)
Space Complexity: O(n) for the concatenated string.
*/

function isRotation(s, t) {
  return (
    s.length === t.length &&
    (s + s).includes(t)
  );
}

// Examples:
console.log("\n4. Check String Rotation");

console.log(isRotation("abcd", "cdab"));
// Output: true

console.log(isRotation("hello", "lohel"));
// Output: true

console.log(isRotation("abcd", "acbd"));
// Output: false

console.log(isRotation("abc", "abcd"));
// Output: false


/*
=========================================================
5. REVERSE WORDS IN A SENTENCE
=========================================================

Example:
Input:  "  JavaScript   is   amazing  "

Output: "amazing is JavaScript"

Approach:
1. trim() removes spaces from both ends.
2. split(/\\s+/) splits on one or more whitespace characters.
3. reverse() reverses the words.
4. join(" ") joins words with a single space.

Time Complexity: O(n)
Space Complexity: O(n)

Note:
This solution creates a new array and a new string.
It is not an in-place string reversal.
*/

function reverseWords(str) {
  return str
    .trim()
    .split(/\s+/)
    .reverse()
    .join(" ");
}

// Examples:
console.log("\n5. Reverse Words");

console.log(reverseWords("  JavaScript   is   amazing  "));
// Output: "amazing is JavaScript"

console.log(reverseWords("I love programming"));
// Output: "programming love I"

console.log(reverseWords("Hello"));
// Output: "Hello"

console.log(reverseWords(""));
// Output: ""


/*
=========================================================
6. TEST CASES USING NODE.JS ASSERT
=========================================================

Run:
node reversalAndRotation.js

If all assertions pass, the test section completes
without throwing an error.
*/

const assert = require("node:assert/strict");

// Test reverseArray
assert.deepStrictEqual(
  reverseArray([1, 2, 3, 4]),
  [4, 3, 2, 1]
);

// Test reverseRange
assert.deepStrictEqual(
  reverseRange([10, 20, 30, 40, 50], 1, 3),
  [10, 40, 30, 20, 50]
);

// Test rotateRight
assert.deepStrictEqual(
  rotateRight([1, 2, 3, 4, 5, 6, 7], 3),
  [5, 6, 7, 1, 2, 3, 4]
);

assert.deepStrictEqual(
  rotateRight([-1, -100, 3, 99], 2),
  [3, 99, -1, -100]
);

assert.deepStrictEqual(
  rotateRight([1, 2], 5),
  [2, 1]
);

assert.deepStrictEqual(
  rotateRight([1, 2, 3], -1),
  [2, 3, 1]
);

assert.deepStrictEqual(
  rotateRight([], 5),
  []
);

// Test isRotation
assert.strictEqual(isRotation("abcd", "cdab"), true);
assert.strictEqual(isRotation("hello", "lohel"), true);
assert.strictEqual(isRotation("abcd", "acbd"), false);
assert.strictEqual(isRotation("abc", "abcd"), false);

// Test reverseWords
assert.strictEqual(
  reverseWords("  JavaScript   is   amazing  "),
  "amazing is JavaScript"
);

assert.strictEqual(reverseWords(""), "");

// All tests passed.
console.log("\nAll test cases passed successfully!");
