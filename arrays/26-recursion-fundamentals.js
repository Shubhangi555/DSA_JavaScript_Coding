
/*
=========================================================
SECTION: RECURSION AND CLOSURES
FILE 01: RECURSION FUNDAMENTALS
=========================================================

TOPICS:
1. What is recursion?
2. Call stack and LIFO
3. How recursive calls execute
4. Base condition
5. Recursive call
6. Return values
7. Factorial using recursion
8. Understanding recursion flow
9. Common mistakes
10. Interview practice

=========================================================
1. WHAT IS RECURSION?
=========================================================

Recursion is a programming technique where a function
calls itself to solve a problem.

A recursive function needs two important things:

1. Base condition:
   Defines when recursion should stop.

2. Recursive call:
   Calls the same function with a smaller or simpler
   problem.

General structure:

function recursiveFunction(parameters) {

    if (baseCondition) {
        return result;
    }

    return recursiveFunction(smallerProblem);
}

Without a proper base condition, recursion may continue
until JavaScript throws a RangeError.
*/

// Example 1: Simple recursion

function greet(n) {
  if (n === 0) {
    return;
  }

  console.log("Hello");

  greet(n - 1);
}

greet(3);

// Output:
// Hello
// Hello
// Hello

/*
=========================================================
2. UNDERSTANDING THE CALL STACK
=========================================================

JavaScript uses a call stack to manage function execution.

The call stack follows LIFO:

Last In, First Out.

A function that calls another function pauses until the
called function finishes.

Example:
*/

// Sequential function calls

function first() {
  console.log("First");
}

function second() {
  console.log("Second");
}

function third() {
  console.log("Third");
}

first();
second();
third();

// Output:
// First
// Second
// Third


// Nested function calls

function firstNested() {
  console.log("First");
}

function secondNested() {
  firstNested();
  console.log("Second");
}

function thirdNested() {
  secondNested();
  console.log("Third");
}

thirdNested();

// Output:
// First
// Second
// Third

/*
DRY RUN:

1. thirdNested() starts.
2. thirdNested() calls secondNested().
3. secondNested() calls firstNested().
4. firstNested() executes and returns.
5. secondNested() continues and executes.
6. secondNested() returns.
7. thirdNested() continues and executes.

The innermost function finishes first.

=========================================================
3. HOW RECURSIVE CALLS EXECUTE
=========================================================

Example:

The code before the recursive call executes while
going deeper into recursion.

The code after the recursive call executes while
returning from recursion.
*/

function count(n) {
  if (n === 0) {
    return;
  }

  console.log("Entering:", n);

  count(n - 1);

  console.log("Returning:", n);
}

count(3);

// Output:
// Entering: 3
// Entering: 2
// Entering: 1
// Returning: 1
// Returning: 2
// Returning: 3

/*
DRY RUN:

CALLING PHASE:

count(3)
    Prints Entering: 3
    Calls count(2)

count(2)
    Prints Entering: 2
    Calls count(1)

count(1)
    Prints Entering: 1
    Calls count(0)

count(0)
    Base condition is true.
    Returns.

RETURNING PHASE:

count(1)
    Prints Returning: 1

count(2)
    Prints Returning: 2

count(3)
    Prints Returning: 3

TOTAL FUNCTION CALLS: 4

Three normal calls + one base-case call.

=========================================================
4. BASE CONDITION AND RECURSIVE CALL
=========================================================

Base condition:
Defines when recursion should stop.

Recursive call:
Calls the same function again with a smaller problem.
*/

function countdown(n) {
  if (n === 0) {
    return;
  }

  console.log(n);

  countdown(n - 1);
}

countdown(3);

// Output:
// 3
// 2
// 1

/*
DRY RUN:

countdown(3)
    Prints 3
    Calls countdown(2)

countdown(2)
    Prints 2
    Calls countdown(1)

countdown(1)
    Prints 1
    Calls countdown(0)

countdown(0)
    Base condition is true.
    Returns.

TOTAL FUNCTION CALLS: 4

=========================================================
5. UNDERSTANDING RETURN VALUES
=========================================================

The return value of a recursive call is passed back
to the previous function call.

Example:
*/

function calculate(n) {
  if (n === 1) {
    return 10;
  }

  return calculate(n - 1) + 5;
}

console.log(calculate(3));

// Output: 20

/*
DRY RUN:

calculate(3)
    return calculate(2) + 5

calculate(2)
    return calculate(1) + 5

calculate(1)
    return 10

RETURNING:

calculate(2)
    10 + 5 = 15

calculate(3)
    15 + 5 = 20

IMPORTANT:

The return value travels back through the call stack.

=========================================================
6. FACTORIAL USING RECURSION
=========================================================

Factorial means multiplying a positive integer by all
the positive integers smaller than it.

Example:

5! = 5 * 4 * 3 * 2 * 1

Mathematically:

0! = 1
1! = 1

RECURSIVE SOLUTION:
*/

function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorial(n - 1);
}

console.log(factorial(5));

// Output: 120

/*
DRY RUN:

factorial(5)
    5 * factorial(4)

factorial(4)
    4 * factorial(3)

factorial(3)
    3 * factorial(2)

factorial(2)
    2 * factorial(1)

factorial(1)
    Returns 1

RETURNING:

factorial(2) = 2 * 1 = 2

factorial(3) = 3 * 2 = 6

factorial(4) = 4 * 6 = 24

factorial(5) = 5 * 24 = 120

OUTPUT: 120

TIME COMPLEXITY: O(n)

Each number from n down to 1 is processed once.

SPACE COMPLEXITY: O(n)

There are n recursive calls on the call stack
for positive n, including the base case.

=========================================================
7. RECURSIVE SUM OF NATURAL NUMBERS
=========================================================

Problem:

Calculate the sum of all natural numbers from 1 to n.

Example:

sum(4) = 4 + 3 + 2 + 1 = 10

RECURSIVE SOLUTION:
*/

function sum(n) {
  if (n === 0) {
    return 0;
  }

  return n + sum(n - 1);
}

console.log(sum(4));

// Output: 10

/*
DRY RUN:

sum(4)
    4 + sum(3)

sum(3)
    3 + sum(2)

sum(2)
    2 + sum(1)

sum(1)
    1 + sum(0)

sum(0)
    Returns 0

RETURNING:

sum(1) = 1 + 0 = 1

sum(2) = 2 + 1 = 3

sum(3) = 3 + 3 = 6

sum(4) = 4 + 6 = 10

TOTAL FUNCTION CALLS: 5

TIME COMPLEXITY: O(n)

SPACE COMPLEXITY: O(n)

=========================================================
8. RECURSION EXECUTION: GOING DOWN AND COMING BACK
=========================================================

Consider:

function example(n) {
    if (n === 0) return;

    console.log("Before:", n);

    example(n - 1);

    console.log("After:", n);
}

Execution has two phases:

PHASE 1: Going deeper

Before: 3
Before: 2
Before: 1

PHASE 2: Returning

After: 1
After: 2
After: 3

The call stack stores pending function executions
until the inner calls finish.

=========================================================
9. COMMON RECURSION MISTAKES
=========================================================

MISTAKE 1: Missing base condition

function test(n) {
    return test(n - 1);
}

This function never reaches a valid stopping condition.

Eventually, it causes a stack overflow.

MISTAKE 2: Incorrect recursive progress

function test(n) {
    if (n === 0) {
        return;
    }

    test(n);
}

The argument never changes.

The function keeps calling itself with the same value.

MISTAKE 3: Incorrect base condition

function factorialWrong(n) {
    if (n === 1) {
        return 1;
    }

    return n * factorialWrong(n - 1);
}

// This does not correctly handle factorialWrong(0).

// Better:

function factorialCorrect(n) {
  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorialCorrect(n - 1);
}

console.log(factorialCorrect(0)); // 1

MISTAKE 4: Forgetting the return statement

function calculateWrong(n) {
  if (n === 0) {
    return 0;
  }

  calculateWrong(n - 1);
}

// The recursive result is not returned to the caller.
// This function returns undefined for positive n.

=========================================================
10. TIME AND SPACE COMPLEXITY
=========================================================

For simple linear recursion:

function count(n) {
    if (n === 0) return;

    count(n - 1);
}

TIME COMPLEXITY: O(n)

There are n + 1 calls, including the base case.

SPACE COMPLEXITY: O(n)

Each recursive call occupies a stack frame until
the deeper call returns.

IMPORTANT:

The exact stack limit depends on the JavaScript engine
and environment. Do not assume a fixed maximum depth.

=========================================================
11. INTERVIEW PRACTICE
=========================================================

QUESTION 1:

function test(n) {
    if (n === 1) {
        return 5;
    }

    return test(n - 1) + 2;
}

console.log(test(4));

// Predict the output.
// Dry-run every call and return value.

---------------------------------------------------------

QUESTION 2:

function mystery(n) {
    if (n === 0) {
        return;
    }

    console.log(n);

    mystery(n - 1);

    console.log(n);
}

mystery(3);

// Predict the complete output.

---------------------------------------------------------

QUESTION 3:

function recursiveSum(n) {
    if (n === 0) {
        return 0;
    }

    return n + recursiveSum(n - 1);
}

console.log(recursiveSum(5));

// Predict the output.
// How many calls happen?

---------------------------------------------------------

QUESTION 4:

function multiply(n) {
    if (n === 1) {
        return 2;
    }

    return 2 * multiply(n - 1);
}

console.log(multiply(4));

// Predict the output.
// Explain the return phase.

=========================================================
12. KEY TAKEAWAYS
=========================================================

1. Recursion means a function calls itself.

2. The call stack follows LIFO.

3. Each recursive call has its own execution context.

4. The base condition stops recursion.

5. Code before a recursive call executes while
   going deeper.

6. Code after a recursive call executes while
   returning.

7. Recursive return values travel back through
   the call stack.

8. Recursive functions consume call-stack space.

9. Missing or incorrect base conditions can cause
   stack overflow.

10. Linear recursion generally has O(n) time and
    O(n) call-stack space.

=========================================================
END OF FILE 01
=========================================================
*/
