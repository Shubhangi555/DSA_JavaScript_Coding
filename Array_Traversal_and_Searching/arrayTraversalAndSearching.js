/*
========================================================
MODULE 3: ARRAYS AND STRINGS
SECTION 3.1: ARRAY TRAVERSAL AND SEARCHING
========================================================

Topics:
1. Forward traversal
2. Backward traversal
3. Two-end traversal
4. Read/write pointer traversal
5. Adjacent-pair traversal
6. Early exit traversal
7. Linear searching
8. First, last and all occurrences
9. Count occurrences
10. Predicate-based searching
11. Check if array is sorted
12. Maximum, minimum and second-largest distinct
13. Frequency Map
14. Prefix sum
========================================================
*/

// ------------------------------------------------------
// 1. FORWARD TRAVERSAL
// Visit every element from left to right.
// ------------------------------------------------------

function forwardTraversal(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

// Example:
// forwardTraversal([10, 20, 30]);


// ------------------------------------------------------
// 2. BACKWARD TRAVERSAL
// Visit every element from right to left.
// ------------------------------------------------------

function backwardTraversal(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
  }
}

// Example:
// backwardTraversal([10, 20, 30]);


// ------------------------------------------------------
// 3. TWO-END TRAVERSAL
// Use two pointers, one at each end.
// ------------------------------------------------------

function twoEndTraversal(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    console.log(arr[left], arr[right]);

    left++;
    right--;
  }
}

// Example:
// twoEndTraversal([10, 20, 30, 40, 50]);


// ------------------------------------------------------
// 4. READ/WRITE POINTER
// Compact valid elements toward the beginning.
// Example: Remove all even numbers.
// ------------------------------------------------------

function removeEvenNumbers(arr) {
  let write = 0;

  for (let read = 0; read < arr.length; read++) {
    if (arr[read] % 2 !== 0) {
      arr[write] = arr[read];
      write++;
    }
  }

  arr.length = write;
  return arr;
}

// Example:
// console.log(removeEvenNumbers([1, 2, 3, 4, 5]));
// Output: [1, 3, 5]


// ------------------------------------------------------
// 5. ADJACENT-PAIR TRAVERSAL
// Compare each element with its next element.
// ------------------------------------------------------

function adjacentPairTraversal(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    console.log(arr[i], arr[i + 1]);
  }
}

// Example:
// adjacentPairTraversal([10, 20, 30, 40]);


// ------------------------------------------------------
// 6. EARLY EXIT TRAVERSAL
// Stop as soon as the required condition is found.
// ------------------------------------------------------

function containsNegative(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      return true;
    }
  }

  return false;
}

// Example:
// console.log(containsNegative([2, 4, -5, 8]));
// Output: true


// ------------------------------------------------------
// 7. LINEAR SEARCH - FIRST OCCURRENCE
// Return the first matching element's index.
// ------------------------------------------------------

function firstIndexOf(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}

// Example:
// console.log(firstIndexOf([10, 20, 30, 20], 20));
// Output: 1


// ------------------------------------------------------
// 8. LINEAR SEARCH - LAST OCCURRENCE
// Search from right to left.
// ------------------------------------------------------

function lastIndexOf(arr, target) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}

// Example:
// console.log(lastIndexOf([10, 20, 30, 20], 20));
// Output: 3


// ------------------------------------------------------
// 9. LINEAR SEARCH - ALL OCCURRENCES
// Store every matching index.
// ------------------------------------------------------

function allIndicesOf(arr, target) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      result.push(i);
    }
  }

  return result;
}

// Example:
// console.log(allIndicesOf([10, 20, 10, 30, 10], 10));
// Output: [0, 2, 4]


// ------------------------------------------------------
// 10. COUNT OCCURRENCES
// Count how many times the target appears.
// ------------------------------------------------------

function countOccurrences(arr, target) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    }
  }

  return count;
}

// Example:
// console.log(countOccurrences([2, 3, 2, 4, 2], 2));
// Output: 3


// ------------------------------------------------------
// 11. PREDICATE-BASED SEARCH
// Find the first element satisfying a condition.
// ------------------------------------------------------

function findFirst(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i])) {
      return {
        index: i,
        value: arr[i]
      };
    }
  }

  return {
    index: -1,
    value: undefined
  };
}

// Example:
// console.log(findFirst([2, 5, 8, 11], num => num > 7));
// Output: { index: 2, value: 8 }


// ------------------------------------------------------
// 12. CHECK IF ARRAY IS SORTED
// Check non-decreasing order.
// Equal adjacent values are allowed.
// ------------------------------------------------------

function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) {
      return false;
    }
  }

  return true;
}

// Example:
// console.log(isSorted([10, 20, 20, 30]));
// Output: true


// ------------------------------------------------------
// 13. FIND MAXIMUM
// ------------------------------------------------------

function findMax(arr) {
  if (arr.length === 0) return undefined;

  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

// Example:
// console.log(findMax([10, 50, 20, 40]));
// Output: 50


// ------------------------------------------------------
// 14. FIND MINIMUM
// ------------------------------------------------------

function findMin(arr) {
  if (arr.length === 0) return undefined;

  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return min;
}

// Example:
// console.log(findMin([10, 50, 20, 40]));
// Output: 10


// ------------------------------------------------------
// 15. SECOND-LARGEST DISTINCT ELEMENT
// Return the second-largest distinct value.
// ------------------------------------------------------

function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];

    if (current > largest) {
      second = largest;
      largest = current;
    } else if (current < largest && current > second) {
      second = current;
    }
  }

  return second === -Infinity ? undefined : second;
}

// Example:
// console.log(secondLargest([10, 30, 30, 20, 40]));
// Output: 30


// ------------------------------------------------------
// 16. FIRST EVEN NUMBER
// Return the first even element and its index.
// ------------------------------------------------------

function findFirstEven(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      return {
        index: i,
        value: arr[i]
      };
    }
  }

  return {
    index: -1,
    value: undefined
  };
}

// Example:
// console.log(findFirstEven([3, 5, 8, 10]));
// Output: { index: 2, value: 8 }


// ------------------------------------------------------
// 17. FREQUENCY MAP
// Count the frequency of each element.
// ------------------------------------------------------

function buildFrequencyMap(arr) {
  const frequency = new Map();

  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];

    frequency.set(
      value,
      (frequency.get(value) || 0) + 1
    );
  }

  return frequency;
}

// Example:
// console.log(buildFrequencyMap([1, 2, 2, 3, 1]));
// Output: Map { 1 => 2, 2 => 2, 3 => 1 }


// ------------------------------------------------------
// 18. PREFIX SUM
// Build cumulative sums for range-sum queries.
// ------------------------------------------------------

function buildPrefixSum(arr) {
  const prefix = [];

  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    prefix.push(sum);
  }

  return prefix;
}

// Sum of elements from index left to right,
// both inclusive.
function rangeSum(prefix, left, right) {
  if (left < 0 || right >= prefix.length || left > right) {
    throw new RangeError("Invalid range");
  }

  if (left === 0) {
    return prefix[right];
  }

  return prefix[right] - prefix[left - 1];
}

// Example:
// const prefix = buildPrefixSum([2, 4, 6, 8]);
// console.log(prefix);                 // [2, 6, 12, 20]
// console.log(rangeSum(prefix, 1, 3)); // 18


// ------------------------------------------------------
// COMPLEXITY SUMMARY
// ------------------------------------------------------

/*
Traversal:             O(n) time
Linear search:         O(n) time
First/last occurrence: O(n) time
All occurrences:      O(n) time
Count occurrences:    O(n) time
Check sorted:          O(n) time, O(1) space
Maximum/minimum:       O(n) time, O(1) space
Second largest:        O(n) time, O(1) space
Frequency Map:         O(n) average time, O(k) space
Prefix Sum:            O(n) build, O(n) space
Range Sum Query:       O(1) time after preprocessing
*/
       
