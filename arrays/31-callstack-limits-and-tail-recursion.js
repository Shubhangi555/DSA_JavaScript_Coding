/*
=========================================================
SECTION: RECURSION AND CLOSURES
FILE 06: CALL STACK LIMITS AND TAIL RECURSION
=========================================================

TOPICS:
1. Understanding call-stack limits
2. Stack overflow
3. RangeError: Maximum call stack size exceeded
4. Deep recursion
5. Converting recursion into iteration
6. What is tail recursion?
7. Normal recursion vs tail recursion
8. Proper Tail Calls (PTC)
9. Does JavaScript optimize tail recursion?
10. When to use recursion or iteration
11. Interview practice

=========================================================
1. UNDERSTANDING CALL-STACK LIMITS
=========================================================

JavaScript uses a call stack to manage function calls.

Every time a function is called, its execution context
is added to the call stack.

When a function finishes, its execution context is removed.

Example:
*/

function first() {
  console.log("First");
}

function second() {
  first();
  console.log("Second");
}

function third() {
  second();
  console.log("Third");
}

third();

// Output:
// First
// Second
// Third

/*
CALL STACK FLOW:

third()
    second()
        first()

first() finishes and is removed.

second() continues and finishes.

third() continues and finishes.

The call stack manages these pending executions.

=========================================================
2. WHAT IS STACK OVERFLOW?
=========================================================

Stack overflow happens when too many function calls
are placed on the call stack.

JavaScript engines have a maximum stack depth.

If recursion becomes too deep, JavaScript can throw:

RangeError: Maximum call stack size exceeded

IMPORTANT:

The exact maximum depth is engine-dependent.

There is no universal fixed limit such as exactly
10,000 calls.

=========================================================
3. DEEP RECURSION EXAMPLE
=========================================================

The following function calls itself repeatedly.

DO NOT RUN THIS EXAMPLE WITH AN EXTREMELY LARGE INPUT.

*/
function recursiveCount(n) {
  if (n === 0) {
    return 0;
  }

  return 1 + recursiveCount(n - 1);
}

console.log(recursiveCount(5));

// Output: 5

/*
For a small input, recursion works correctly.

But if n becomes extremely large, the function may
exceed the JavaScript call-stack limit.

Example:

recursiveCount(1000000);

This is likely to cause a RangeError in common
JavaScript environments.

=========================================================
4. UNDERSTANDING WHY DEEP RECURSION FAILS
=========================================================

Consider:

function count(n) {
    if (n === 0) return 0;

    return 1 + count(n - 1);
}

For count(3):

count(3)
    count(2)
        count(1)
            count(0)

All these calls must remain pending until the
deeper call returns.

As n increases, more function calls accumulate
on the call stack.

The stack has limited capacity.

When that capacity is exceeded, a stack overflow occurs.

=========================================================
5. CONVERTING RECURSION INTO ITERATION
=========================================================

A common solution for deep linear recursion is to
replace recursive calls with a loop.

Recursive approach:
*/

function recursiveSum(n) {
  if (n === 0) {
    return 0;
  }

  return n + recursiveSum(n - 1);
}

console.log(recursiveSum(5));

// Output: 15

/*
Iterative approach:
*/

function iterativeSum(n) {
  let total = 0;

  for (let i = 1; i <= n; i++) {
    total += i;
  }

  return total;
}

console.log(iterativeSum(5));

// Output: 15

/*
COMPARISON:

Recursive:

- Creates a new function call for each step.
- Uses O(n) call-stack space.
- Can overflow for sufficiently large n.

Iterative:

- Uses a loop.
- Does not create a new function call for every step.
- Uses O(1) extra space.

Both have O(n) time complexity.

=========================================================
6. WHAT IS TAIL RECURSION?
=========================================================

Tail recursion is a form of recursion where the
recursive call is the final operation performed
by the function.

In other words:

Nothing needs to be calculated after the recursive
call returns.

Example of normal recursion:
*/

function normalRecursion(n) {
  if (n === 0) {
    return 0;
  }

  return n + normalRecursion(n - 1);
}

console.log(normalRecursion(4));

// Output: 10

/*
WHY IS THIS NOT TAIL RECURSION?

Look at:

return n + normalRecursion(n - 1);

After normalRecursion(n - 1) returns, JavaScript
still needs to add n.

The addition happens after the recursive call returns.

Therefore, the recursive call is not the final operation.

=========================================================
7. TAIL-RECURSIVE VERSION
=========================================================

We can move the pending calculation into an accumulator.

An accumulator stores the result calculated so far.

*/
function tailRecursiveSum(n, total = 0) {
  if (n === 0) {
    return total;
  }

  return tailRecursiveSum(n - 1, total + n);
}

console.log(tailRecursiveSum(4));

// Output: 10

/*
DRY RUN:

tailRecursiveSum(4, 0)

tailRecursiveSum(3, 4)

tailRecursiveSum(2, 7)

tailRecursiveSum(1, 9)

tailRecursiveSum(0, 10)

Base condition is true.

Returns 10.

WHY IS THIS TAIL RECURSION?

Look at:

return tailRecursiveSum(n - 1, total + n);

The function directly returns the recursive call.

There is no additional calculation waiting after
the recursive call returns.

=========================================================
8. NORMAL RECURSION VS TAIL RECURSION
=========================================================

NORMAL RECURSION:

function calculate(n) {
    if (n === 0) return 0;

    return n + calculate(n - 1);
}

The addition happens after the recursive call returns.

TAIL RECURSION:

function calculate(n, total = 0) {
    if (n === 0) return total;

    return calculate(n - 1, total + n);
}

The accumulated result is passed into the next call.

The recursive call is the final operation.

IMPORTANT:

Tail recursion describes the structure of the function.

It does not automatically mean JavaScript will
use less stack space.

=========================================================
9. WHAT ARE PROPER TAIL CALLS (PTC)?
=========================================================

Proper Tail Calls are an optimization defined by
the ECMAScript specification.

When a recursive call qualifies for this optimization,
the engine can reuse the current execution frame
instead of creating another one.

This can prevent stack growth for eligible tail calls.

JavaScript's specification includes Proper Tail Calls
under strict-mode conditions.

However, support in JavaScript engines is limited.

Safari's JavaScriptCore is a notable implementation.

Do not assume that Chrome, Firefox, or Node.js will
optimize tail recursion.

=========================================================
10. DOES TAIL RECURSION PREVENT STACK OVERFLOW?
=========================================================

Not necessarily.

Consider:

function tailRecursiveSum(n, total = 0) {
  if (n === 0) return total;

  return tailRecursiveSum(n - 1, total + n);
}

This is structurally tail-recursive.

But if the JavaScript engine does not apply proper
tail-call optimization, every call still consumes
call-stack space.

Therefore, a sufficiently large input can still
cause a stack overflow.

IMPORTANT INTERVIEW ANSWER:

Tail recursion makes a function eligible for
tail-call optimization.

But JavaScript does not guarantee that every engine
will optimize it.

=========================================================
11. TAIL RECURSION VS MEMOIZATION
=========================================================

These concepts solve different problems.

TAIL RECURSION:

Focus:
Reducing call-stack usage when proper tail-call
optimization is supported.

MEMOIZATION:

Focus:
Avoiding repeated calculations by storing results.

Example:

Fibonacci memoization stores previously calculated
Fibonacci values.

Tail recursion changes how the recursive calculation
is structured.

One does not automatically provide the benefits
of the other.

=========================================================
12. WHEN SHOULD WE USE RECURSION?
=========================================================

Recursion is useful when:

1. The problem naturally breaks into smaller versions
   of itself.
2. The data structure is recursive, such as a tree.
3. The depth is manageable.
4. The recursive solution is easier to understand.

Examples:

- Tree traversal
- DFS
- Factorial
- Recursive backtracking
- Divide and conquer algorithms

=========================================================
13. WHEN SHOULD WE USE ITERATION?
=========================================================

Iteration is useful when:

1. The problem requires very deep repetition.
2. Stack overflow is a concern.
3. A loop provides a simpler solution.
4. You want to reduce call-stack memory usage.

Examples:

- Large counting loops
- Summation
- Processing large arrays
- Deep linked-list traversal
- Iterative DFS using an explicit stack

=========================================================
14. QUICK COMPARISON
=========================================================

Approach              Main purpose

Normal recursion      Solve smaller subproblems
Tail recursion        Recursive call is final operation
Memoization           Reuse previously calculated results
Iteration             Repeat work using loops
Explicit stack        Manage pending work manually

=========================================================
15. INTERVIEW PRACTICE
=========================================================

QUESTION 1: NORMAL OR TAIL RECURSION?

function calculate(n) {
  if (n === 0) {
    return 0;
  }

  return n + calculate(n - 1);
}

// Is this normal recursion or tail recursion?
// Explain why.

---------------------------------------------------------

QUESTION 2: TAIL RECURSION

function calculate(n, total = 0) {
  if (n === 0) {
    return total;
  }

  return calculate(n - 1, total + n);
}

console.log(calculate(5));

// Predict the output.
// Dry-run the accumulator values.

---------------------------------------------------------

QUESTION 3: CALL COUNT

function count(n) {
  if (n === 0) {
    return;
  }

  count(n - 1);
}

count(5);

// How many function calls happen?
// Include the base-case call.

---------------------------------------------------------

QUESTION 4: STACK OVERFLOW

Why can a recursive function fail for a very large
input even if it has a correct base condition?

Explain the role of the call stack.

---------------------------------------------------------

QUESTION 5: OPTIMIZATION

You need to process a linked list containing
100,000 nodes.

Would you choose recursive traversal or iterative
traversal?

Explain your choice.

=========================================================
16. KEY TAKEAWAYS
=========================================================

1. JavaScript manages function calls using a call stack.

2. Every recursive call can add another stack frame.

3. Deep recursion can cause a RangeError.

4. The exact stack limit depends on the engine.

5. Iteration can replace many forms of linear recursion.

6. Tail recursion means the recursive call is the
   final operation.

7. An accumulator can help transform normal recursion
   into tail recursion.

8. Proper Tail Calls can reuse execution frames.

9. Do not assume all JavaScript engines optimize
   tail recursion.

10. Memoization avoids repeated calculations.
    Tail-call optimization concerns stack usage.

11. For very deep structures, iterative traversal
    is often safer.

=========================================================
END OF FILE 06
=========================================================
*/
