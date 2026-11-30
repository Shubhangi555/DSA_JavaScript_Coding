
/*
=========================================================
SECTION: RECURSION AND CLOSURES
FILE 04: MEMOIZATION AND FIBONACCI
=========================================================

TOPICS:
1. What is memoization?
2. Why memoization is needed
3. Understanding Map as a cache
4. Creating a reusable memoize function
5. How closures retain the cache
6. Independent memoization caches
7. Fibonacci using recursion
8. Understanding the Fibonacci recursion tree
9. Why naive Fibonacci is inefficient
10. Fibonacci with memoization
11. Memoization vs iteration
12. Interview practice

=========================================================
1. WHAT IS MEMOIZATION?
=========================================================

Memoization is an optimization technique.

It stores the result of an expensive function call so
that when the same input is provided again, the
previously calculated result can be reused.

Instead of calculating the same result repeatedly,
we retrieve it from a cache.

Example:

square(5) = 25

First call:
- Calculate 5 * 5.
- Store 5 -> 25 in the cache.

Second call:
- Check the cache.
- Find 5 -> 25.
- Return 25 without recalculating.

=========================================================
2. WHY DO WE NEED MEMOIZATION?
=========================================================

Consider this function:
*/

function slowSquare(n) {
  console.log("Calculating:", n);

  return n * n;
}

console.log(slowSquare(5));
console.log(slowSquare(5));

// Output:
// Calculating: 5
// 25
// Calculating: 5
// 25

/*
Both calls perform the calculation.

We can improve this by storing the result.

=========================================================
3. UNDERSTANDING MAP AS A CACHE
=========================================================

Map stores key-value pairs.

Example:

const cache = new Map();

cache.set(5, 25);

cache.has(5); // true
cache.get(5); // 25

For memoization:

Key   -> Function input
Value -> Previously calculated result

=========================================================
4. CREATING A REUSABLE MEMOIZE FUNCTION
=========================================================

We can create a function that accepts another function.

It returns a new function that checks the cache
before performing the calculation.

*/
function memoize(fn) {
  const cache = new Map();

  return function (n) {
    if (cache.has(n)) {
      console.log("From cache:", n);

      return cache.get(n);
    }

    console.log("Calculating:", n);

    const result = fn(n);

    cache.set(n, result);

    return result;
  };
}

const square = memoize(function (n) {
  return n * n;
});

console.log(square(5));
console.log(square(5));
console.log(square(3));
console.log(square(3));

/*
OUTPUT:

Calculating: 5
25

From cache: 5
25

Calculating: 3
9

From cache: 3
9

DRY RUN:

First square(5):

1. Check cache.has(5).
2. Result is false.
3. Calculate 5 * 5 = 25.
4. Store cache.set(5, 25).
5. Return 25.

Second square(5):

1. Check cache.has(5).
2. Result is true.
3. Retrieve cache.get(5).
4. Return 25.

No new calculation happens.

=========================================================
5. HOW CLOSURES RETAIN THE CACHE
=========================================================

Look at the memoize function again.

function memoize(fn) {
    const cache = new Map();

    return function(n) {
        // Uses cache
    };
}

The returned function accesses cache even after
memoize() has finished executing.

WHY?

Because the returned function forms a closure over
the cache variable.

The cache remains available as long as the returned
function is reachable.

This is a practical use of closures.

=========================================================
6. INDEPENDENT MEMOIZATION CACHES
=========================================================

Every call to memoize() creates a new Map.

Example:
*/

function createMemoizedFunction(fn) {
  const cache = new Map();

  return function (n) {
    if (cache.has(n)) {
      console.log("Cache hit:", n);
      return cache.get(n);
    }

    console.log("Calculating:", n);

    const result = fn(n);
    cache.set(n, result);

    return result;
  };
}

const memoizedSquare = createMemoizedFunction(n => n * n);
const memoizedDouble = createMemoizedFunction(n => n * 2);

console.log(memoizedSquare(5));
console.log(memoizedDouble(5));

console.log(memoizedSquare(5));
console.log(memoizedDouble(5));

/*
OUTPUT:

Calculating: 5
25

Calculating: 5
10

Cache hit: 5
25

Cache hit: 5
10

WHY?

memoizedSquare has its own Map.

memoizedDouble has its own Map.

The cache for square stores:

5 -> 25

The cache for double stores:

5 -> 10

The two caches do not overwrite each other.

=========================================================
7. FIBONACCI USING RECURSION
=========================================================

The Fibonacci sequence is:

0, 1, 1, 2, 3, 5, 8, 13, 21, 34 ...

Each number is the sum of the previous two numbers.

Mathematical definition:

fib(0) = 0
fib(1) = 1

fib(n) = fib(n - 1) + fib(n - 2)

Recursive implementation:
*/

function fibonacci(n) {
  if (n <= 1) {
    return n;
  }

  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(5));

// Output: 5

/*
DRY RUN:

fibonacci(5)
    fibonacci(4) + fibonacci(3)

fibonacci(4)
    fibonacci(3) + fibonacci(2)

fibonacci(3)
    fibonacci(2) + fibonacci(1)

fibonacci(2)
    fibonacci(1) + fibonacci(0)

Base cases:

fibonacci(1) = 1
fibonacci(0) = 0

Returning:

fibonacci(2) = 1 + 0 = 1

fibonacci(3) = 1 + 1 = 2

fibonacci(4) = 2 + 1 = 3

fibonacci(5) = 3 + 2 = 5

=========================================================
8. UNDERSTANDING THE FIBONACCI RECURSION TREE
=========================================================

fibonacci(5)
|
|-- fibonacci(4)
|   |
|   |-- fibonacci(3)
|   |   |
|   |   |-- fibonacci(2)
|   |   |-- fibonacci(1)
|   |
|   |-- fibonacci(2)
|
|-- fibonacci(3)
    |
    |-- fibonacci(2)
    |
    |-- fibonacci(1)

IMPORTANT:

The same inputs are calculated multiple times.

For example:

fibonacci(3) is called more than once.

fibonacci(2) is also called multiple times.

This repeated work makes the naive implementation
inefficient.

=========================================================
9. WHY NAIVE FIBONACCI IS INEFFICIENT
=========================================================

Consider:

fibonacci(5)
    fibonacci(4) + fibonacci(3)

While calculating fibonacci(4), the function calculates
fibonacci(3).

Then fibonacci(5) calculates fibonacci(3) again.

The same problem happens with fibonacci(2).

We are repeating calculations.

COMPLEXITY:

Time: O(2^n) as a simple upper bound.
More precisely, it grows exponentially.

Call stack: O(n).

Why is stack space O(n)?

The deepest chain of calls decreases n by 1 each time.

=========================================================
10. FIBONACCI WITH MEMOIZATION
=========================================================

We can store Fibonacci results in a Map.

Before calculating a value:
1. Check whether it is already cached.
2. If cached, return it.
3. Otherwise, calculate it.
4. Store the result.
5. Return the result.

*/
function fibonacciMemoized() {
  const cache = new Map();

  function fib(n) {
    if (n <= 1) {
      return n;
    }

    if (cache.has(n)) {
      console.log("From cache:", n);

      return cache.get(n);
    }

    console.log("Calculating:", n);

    const result = fib(n - 1) + fib(n - 2);

    cache.set(n, result);

    return result;
  }

  return fib;
}

const optimizedFibonacci = fibonacciMemoized();

console.log(optimizedFibonacci(5));

// Output: 5

/*
POSSIBLE CALCULATION FLOW:

Calculating: 5
Calculating: 4
Calculating: 3
Calculating: 2
From cache: 3

Output: 5

Exact cache-hit messages depend on the order of calls.

CACHE CONTENT AFTER fibonacci(5):

2 -> 1
3 -> 2
4 -> 3
5 -> 5

The base cases 0 and 1 are returned directly
and are not stored in this implementation.

=========================================================
11. WHY DOES MEMOIZATION IMPROVE PERFORMANCE?
=========================================================

Without memoization:

fibonacci(3) may be calculated multiple times.

fibonacci(2) may also be calculated multiple times.

With memoization:

The first calculation of fibonacci(3) is stored.

Later calls retrieve its value from the Map.

Each non-base input is calculated only once.

COMPLEXITY:

Naive Fibonacci:

Time: O(2^n) upper bound.
Call stack: O(n).

Memoized Fibonacci:

Time: O(n), assuming average O(1) Map operations.
Cache space: O(n).
Call stack: O(n).

IMPORTANT:

Memoization reduces repeated calculations.

It does not remove recursive function calls entirely.

=========================================================
12. IMPORTANT: MEMOIZATION AND RECURSIVE CALLS
=========================================================

Consider this pattern:

function fibonacci(n) {
    if (n <= 1) return n;

    return fibonacci(n - 1) + fibonacci(n - 2);
}

const memoizedFibonacci = memoize(fibonacci);

Calling memoizedFibonacci(5) caches the outer call.

However, inside the original fibonacci function,
recursive calls still call fibonacci() directly.

Those internal calls do not automatically pass
through the memoized wrapper.

Therefore, this pattern does not fully memoize the
recursive computation.

The solution used in this file is:

function fibonacciMemoized() {
    const cache = new Map();

    function fib(n) {
        // Check cache.
        // Calculate recursively using fib().
        // Store the result.
    }

    return fib;
}

The recursive calls use fib(), which checks the
same cache every time.

=========================================================
13. MEMOIZATION VS ITERATION
=========================================================

Memoization:

- Stores previously calculated results.
- Avoids repeating expensive calculations.
- Often works well with recursive solutions.
- Uses additional cache memory.

Iteration:

- Uses loops instead of recursive function calls.
- Avoids recursive call-stack growth.
- Can be more memory-efficient.

Example: Iterative Fibonacci
*/

function fibonacciIterative(n) {
  if (n <= 1) {
    return n;
  }

  let previous = 0;
  let current = 1;

  for (let i = 2; i <= n; i++) {
    const next = previous + current;

    previous = current;
    current = next;
  }

  return current;
}

console.log(fibonacciIterative(5));

// Output: 5

/*
COMPLEXITY:

Time: O(n).
Extra space: O(1).

The iterative version stores only the previous
two Fibonacci values.

=========================================================
14. WHEN SHOULD WE USE MEMOIZATION?
=========================================================

Memoization is useful when:

1. A function is called repeatedly with the same inputs.
2. The function is expensive to calculate.
3. The function produces the same output for the same
   input and relevant state.

Examples:

- Fibonacci
- Dynamic programming problems
- Repeated calculations
- Recursive problems with overlapping subproblems

IMPORTANT:

Memoization is safest for pure functions.

A pure function returns the same result for the same
input and does not depend on changing external state.

If the result depends on additional variables, the
cache key must account for them too.

=========================================================
15. INTERVIEW PRACTICE
=========================================================

QUESTION 1: MEMOIZATION

function memoize(fn) {
  const cache = new Map();

  return function (n) {
    if (cache.has(n)) {
      return cache.get(n);
    }

    const result = fn(n);
    cache.set(n, result);

    return result;
  };
}

let calls = 0;

const square = memoize(function (n) {
  calls++;
  return n * n;
});

console.log(square(4));
console.log(square(4));
console.log(square(5));
console.log(calls);

// Predict all outputs.
// How many times is the original function executed?

---------------------------------------------------------

QUESTION 2: FIBONACCI

function fib(n) {
  if (n <= 1) {
    return n;
  }

  return fib(n - 1) + fib(n - 2);
}

console.log(fib(6));

// Predict the output.
// Show the first two recursive calls.

---------------------------------------------------------

QUESTION 3: CACHE UNDERSTANDING

const cache = new Map();

cache.set(2, 10);
cache.set(3, 15);

console.log(cache.has(2));
console.log(cache.get(3));
console.log(cache.has(5));

// Predict all three outputs.

---------------------------------------------------------

QUESTION 4: MEMOIZED FUNCTION

function memoize(fn) {
  const cache = new Map();

  return function (n) {
    if (cache.has(n)) {
      console.log("Cache");
      return cache.get(n);
    }

    console.log("Calculate");

    const result = fn(n);
    cache.set(n, result);

    return result;
  };
}

const double = memoize(n => n * 2);

console.log(double(5));
console.log(double(5));
console.log(double(3));
console.log(double(3));

// Predict the complete output in order.

=========================================================
16. KEY TAKEAWAYS
=========================================================

1. Memoization stores previously calculated results.

2. Map is useful for storing input-result pairs.

3. A closure allows a returned function to retain
   access to its cache.

4. Each call to memoize() creates an independent cache.

5. Naive recursive Fibonacci repeats calculations.

6. Memoized Fibonacci calculates each non-base input
   once and reuses cached results.

7. Memoized Fibonacci has O(n) time complexity.

8. Memoization reduces repeated work but does not
   eliminate recursive call-stack usage.

9. Iterative Fibonacci uses O(1) extra space.

10. Recursive memoization and iterative solutions
    are different optimization approaches.

=========================================================
END OF FILE 04
=========================================================
*/
