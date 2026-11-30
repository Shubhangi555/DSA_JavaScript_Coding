
/*
=========================================================
MODULE 2 - SECTION 2.13
NUMBERS, SAFE INTEGERS AND BIGINT
=========================================================

Topics:
1. Infinity and -Infinity
2. NaN and Number.isNaN()
3. Integer division: trunc, floor, ceil
4. Number.isInteger()
5. Number.isSafeInteger()
6. parseInt() vs Number()
7. BigInt
8. Floating-point precision

Purpose:
Understand JavaScript number behaviour for DSA
and technical interviews.
*/


// =======================================================
// 1. INFINITY AND -INFINITY
// =======================================================

// Infinity is useful as an initial minimum value.

let bestMin = Infinity;

for (const x of [5, 3, 8]) {
  bestMin = Math.min(bestMin, x);
}

console.log(bestMin); // 3


// -Infinity is useful as an initial maximum value.

let bestMax = -Infinity;

for (const x of [5, 3, 8]) {
  bestMax = Math.max(bestMax, x);
}

console.log(bestMax); // 8


console.assert(-Infinity < Number.MIN_SAFE_INTEGER);
console.assert(Infinity > Number.MAX_SAFE_INTEGER);


// =======================================================
// 2. NaN - NOT A NUMBER
// =======================================================

// NaN can result from invalid numeric operations.

console.log(0 / 0);       // NaN
console.log("hello" * 2); // NaN
console.log(Math.sqrt(-1)); // NaN


// NaN is not equal to itself.

console.log(NaN === NaN); // false


// Number.isNaN() checks without type conversion.

console.log(Number.isNaN(NaN));     // true
console.log(Number.isNaN("abc"));   // false
console.log(Number.isNaN(100));     // false


// Difference between isNaN() and Number.isNaN()

console.log(isNaN("abc"));         // true
console.log(Number.isNaN("abc")); // false

console.assert(Number.isNaN(0 / 0));
console.assert(!Number.isNaN("abc"));


// =======================================================
// 3. INTEGER DIVISION AND ROUNDING
// =======================================================

// JavaScript division returns a decimal when required.

console.log(7 / 2); // 3.5


// Math.trunc() removes decimal digits towards zero.

console.log(Math.trunc(7 / 2));  // 3
console.log(Math.trunc(-7 / 2)); // -3


// Math.floor() rounds towards negative infinity.

console.log(Math.floor(7 / 2));  // 3
console.log(Math.floor(-7 / 2)); // -4


// Math.ceil() rounds towards positive infinity.

console.log(Math.ceil(7 / 2));  // 4
console.log(Math.ceil(-7 / 2)); // -3


console.assert(Math.trunc(-7 / 2) === -3);
console.assert(Math.floor(-7 / 2) === -4);


// =======================================================
// 4. Number.isInteger()
// =======================================================

// Checks whether a number has no fractional part.

console.log(Number.isInteger(5));   // true
console.log(Number.isInteger(5.0)); // true
console.log(Number.isInteger(5.5)); // false

console.assert(Number.isInteger(5));
console.assert(!Number.isInteger(5.5));


// =======================================================
// 5. Number.isSafeInteger()
// =======================================================

// JavaScript Number can safely represent integers only
// within the range -(2^53 - 1) to (2^53 - 1).

console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991

console.log(Number.MIN_SAFE_INTEGER);
// -9007199254740991


console.log(Number.isSafeInteger(100)); // true

console.log(
  Number.isSafeInteger(2 ** 53 - 1)
); // true

console.log(
  Number.isSafeInteger(2 ** 53)
); // false


console.assert(Number.isSafeInteger(2 ** 53 - 1));
console.assert(!Number.isSafeInteger(2 ** 53));


// =======================================================
// 6. parseInt() VS Number()
// =======================================================

// parseInt() reads an integer from the beginning
// of a string.

console.log(parseInt("12px")); // 12
console.log(parseInt("08"));   // 8


// Number() tries to convert the entire value.

console.log(Number("12"));   // 12
console.log(Number("12px")); // NaN


// Important trap: Do not pass a number to parseInt()
// expecting it to preserve its decimal representation.

console.log(parseInt(0.0000005)); // 5

// Explanation:
// 1. Number becomes string "5e-7".
// 2. parseInt reads the initial integer digits.
// 3. It stops at "e".
// 4. Result is 5.


console.assert(parseInt("12px") === 12);
console.assert(Number.isNaN(Number("12px")));
console.assert(parseInt(0.0000005) === 5);


// =======================================================
// 7. BIGINT
// =======================================================

// BigInt supports exact integers beyond the safe
// integer range of Number.

// Add n at the end of an integer literal.

const big = 2n ** 64n;

console.log(big);
// 18446744073709551616n

console.log(big.toString());
// "18446744073709551616"


// BigInt and Number cannot be mixed directly.

try {
  console.log(big + 1);
} catch (error) {
  console.log(error instanceof TypeError); // true
}


// Convert Number to BigInt when it is an integer.

console.log(big + 1n);
// 18446744073709551617n


// BigInt division truncates the decimal part.

console.log(7n / 2n); // 3n


// Convert BigInt to Number only when the result
// is safely representable.

const smallBig = 100n;

console.log(Number(smallBig)); // 100


// =======================================================
// 8. FACTORIAL: NUMBER VS BIGINT
// =======================================================

// Factorial of 25 exceeds the safe integer range.

let fNum = 1;
let fBig = 1n;

for (let i = 1; i <= 25; i++) {
  fNum *= i;
  fBig *= BigInt(i);
}

console.log(fNum); // May lose precision
console.log(fBig); // Exact factorial

console.log(
  fBig === 15511210043330985984000000n
); // true

console.log(BigInt(fNum) === fBig); // false


// =======================================================
// 9. FLOATING-POINT PRECISION
// =======================================================

// Some decimal values cannot be represented exactly
// in binary floating-point format.

console.log(0.1 + 0.2);
// 0.30000000000000004

console.log(0.1 + 0.2 === 0.3);
// false


// For money calculations, use integer paise
// instead of repeatedly adding decimal rupees.

let paise = 0;

for (let i = 0; i < 10; i++) {
  paise += 10;
}

console.log(paise);       // 100
console.log(paise / 100); // 1


// =======================================================
// 10. FINAL ASSERTIONS
// =======================================================

console.assert(Infinity > 1000000);

console.assert(Number.isNaN(NaN));

console.assert(Math.trunc(-7 / 2) === -3);

console.assert(Math.floor(-7 / 2) === -4);

console.assert(Number.isInteger(5));

console.assert(Number.isSafeInteger(2 ** 53 - 1));

console.assert(!Number.isSafeInteger(2 ** 53));

console.assert(parseInt("12px") === 12);

console.assert(Number.isNaN(Number("12px")));

console.assert(big + 1n === 18446744073709551617n);

console.assert(7n / 2n === 3n);

console.assert(fBig === 15511210043330985984000000n);

console.assert(Math.round(0.1 * 10 * 100) === 100);

console.log("All section checks completed!");
