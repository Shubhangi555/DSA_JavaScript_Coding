/*
=========================================================
2.14 - JAVASCRIPT BITWISE OPERATORS
=========================================================

Topics:
1. 32-bit integer conversion
2. Bitwise operators
3. Test, set, clear and toggle bits
4. Lowest set bit
5. Count set bits (Kernighan's algorithm)
6. XOR and finding unique numbers
7. Generate subsets using bitmasks
8. Math.clz32()
9. Common bitwise pitfalls
10. BigInt bitwise operations
*/


// =======================================================
// 1. BITWISE OPERATORS
// =======================================================

// JavaScript Number bitwise operations use 32-bit integers.

// &  AND
console.log(5 & 3);
// 0101
// 0011
// ----
// 0001 = 1


// |  OR
console.log(5 | 3);
// 0101
// 0011
// ----
// 0111 = 7


// ^  XOR
console.log(5 ^ 3);
// 0101
// 0011
// ----
// 0110 = 6


// ~  NOT
console.log(~5);
// -6


// <<  Left shift
console.log(5 << 1);
// 10


// >>  Signed right shift
console.log(8 >> 1);
// 4

console.log(-7 >> 1);
// -4


// >>>  Unsigned right shift
console.log(-7 >>> 1);
// 2147483644


// =======================================================
// 2. IMPORTANT XOR PROPERTIES
// =======================================================

// x ^ 0 = x
console.log(5 ^ 0); // 5

// x ^ x = 0
console.log(5 ^ 5); // 0

// XOR is commutative
console.log(5 ^ 3); // 6
console.log(3 ^ 5); // 6

// XOR is associative
console.log((5 ^ 3) ^ 2);
console.log(5 ^ (3 ^ 2));


// =======================================================
// 3. TEST, SET, CLEAR AND TOGGLE A BIT
// =======================================================

// Check whether bit at position p is set.
// Positions start from 0, from the right.

function hasBit(num, p) {
  return (num & (1 << p)) !== 0;
}

console.log(hasBit(10, 1)); // true
console.log(hasBit(10, 0)); // false


// Set a bit to 1.
function setBit(num, p) {
  return num | (1 << p);
}

console.log(setBit(10, 0)); // 11


// Clear a bit to 0.
function clearBit(num, p) {
  return num & ~(1 << p);
}

console.log(clearBit(10, 3)); // 2


// Toggle a bit.
// 0 becomes 1, and 1 becomes 0.
function toggleBit(num, p) {
  return num ^ (1 << p);
}

console.log(toggleBit(10, 1)); // 8
console.log(toggleBit(10, 0)); // 11


// =======================================================
// 4. LOWEST SET BIT
// =======================================================

// x & -x isolates the rightmost set bit.

function lowestSetBit(x) {
  return x & -x;
}

console.log(lowestSetBit(12));
// 12 = 1100
// Result = 0100 = 4


// =======================================================
// 5. CLEAR THE RIGHTMOST SET BIT
// =======================================================

// x & (x - 1) clears the rightmost set bit.

console.log(12 & (12 - 1));
// 1100 & 1011
// 1000 = 8


// =======================================================
// 6. COUNT SET BITS - KERNIGHAN'S ALGORITHM
// =======================================================

function countSetBits(num) {
  let count = 0;

  // Convert the 32-bit pattern to unsigned.
  num = num >>> 0;

  while (num !== 0) {
    num = num & (num - 1);
    count++;
  }

  return count;
}

console.log(countSetBits(11)); // 3
console.log(countSetBits(15)); // 4
console.log(countSetBits(8));  // 1
console.log(countSetBits(0));  // 0
console.log(countSetBits(-1)); // 32


// =======================================================
// 7. FIND THE UNIQUE NUMBER USING XOR
// =======================================================

// Every number appears twice except one number.
// XOR cancels duplicate numbers.

function singleNumber(nums) {
  let result = 0;

  for (const num of nums) {
    result ^= num;
  }

  return result;
}

console.log(singleNumber([2, 3, 5, 3, 2]));
// 5


// =======================================================
// 8. GENERATE ALL SUBSETS USING BITMASKS
// =======================================================

// Each bit represents whether an item is selected.
// This Number-based implementation is intended for
// small arrays (practically around 20 elements or fewer).

function subsetsByMask(items) {
  const result = [];
  const n = items.length;

  if (n > 30) {
    throw new Error("Use BigInt masks for larger bitmasks.");
  }

  const totalMasks = 2 ** n;

  for (let mask = 0; mask < totalMasks; mask++) {
    const subset = [];

    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) {
        subset.push(items[i]);
      }
    }

    result.push(subset);
  }

  return result;
}

console.log(subsetsByMask(["a", "b", "c"]));

// Output:
// []
// ["a"]
// ["b"]
// ["a", "b"]
// ["c"]
// ["a", "c"]
// ["b", "c"]
// ["a", "b", "c"]


// =======================================================
// 9. MATH.CLZ32()
// =======================================================

// Counts leading zero bits in a 32-bit unsigned integer.

console.log(Math.clz32(1));  // 31
console.log(Math.clz32(8));  // 28
console.log(Math.clz32(0));  // 32


// =======================================================
// 10. COMMON BITWISE PITFALLS
// =======================================================

// Number bitwise operations use 32-bit patterns.

console.log(1 << 31); // -2147483648

// Shift counts use only their lowest 5 bits.
console.log(1 << 32); // 1
console.log(1 << 33); // 2

// Unsigned right shift converts the result to unsigned.
console.log(-1 >>> 0); // 4294967295

// Higher bits are discarded during Number bitwise conversion.
console.log(2 ** 32 | 0); // 0


// =======================================================
// 11. BIGINT BITWISE OPERATIONS
// =======================================================

// BigInt supports bitwise operations beyond 32 bits.
// Use BigInt values consistently; do not mix with Number.

const big = 1n << 40n;

console.log(big);
console.log(big | 1n);
console.log(big & (1n << 40n));


// =======================================================
// 12. TIME COMPLEXITY
// =======================================================

/*
Operation / Problem                 Complexity

Single bitwise operation            O(1)
Check a bit                         O(1)
Set a bit                           O(1)
Clear a bit                         O(1)
Toggle a bit                        O(1)
Count set bits (Kernighan)          O(k)
Find unique number using XOR        O(n)
Generate all subsets                O(n * 2^n)

k = number of set bits
n = number of input elements
*/


// =======================================================
// 13. PRACTICE ASSERTIONS
// =======================================================

console.assert(5 & 3 === 1);
console.assert((5 | 3) === 7);
console.assert((5 ^ 3) === 6);

console.assert(hasBit(10, 1) === true);
console.assert(hasBit(10, 0) === false);

console.assert(setBit(10, 0) === 11);
console.assert(clearBit(10, 3) === 2);
console.assert(toggleBit(10, 1) === 8);

console.assert(lowestSetBit(12) === 4);

console.assert(countSetBits(11) === 3);
console.assert(countSetBits(15) === 4);

console.assert(
  singleNumber([2, 3, 5, 3, 2]) === 5
);

console.assert(Math.clz32(1) === 31);

console.log("All bitwise practice checks completed!");
               
