
/*
=========================================================
SECTION: RECURSION AND CLOSURES
FILE 03: CLOSURES
=========================================================

TOPICS:
1. Understanding lexical scope
2. What is a closure?
3. How closures retain variables
4. Closure after the outer function returns
5. Private variables using closures
6. Creating independent closures
7. Shared state in nested functions
8. Closures with loops: let vs var
9. Nested function scope
10. Practical use cases
11. Common interview questions
12. Interview practice

=========================================================
1. UNDERSTANDING LEXICAL SCOPE
=========================================================

Lexical scope means that a function's access to variables
is determined by where the function is written in the code.

An inner function can access variables declared in its
outer function.

Example:
*/

function outerScope() {
  let message = "Hello from outer function";

  function innerScope() {
    console.log(message);
  }

  innerScope();
}

outerScope();

// Output:
// Hello from outer function

/*
WHY?

innerScope() is written inside outerScope().

Therefore, it can access variables from outerScope().

=========================================================
2. WHAT IS A CLOSURE?
=========================================================

A closure is created when a function retains access to
variables from its surrounding lexical environment.

This access continues even after the outer function
has finished executing, as long as the inner function
remains reachable.

Example:
*/

function outer() {
  let count = 10;

  function inner() {
    console.log(count);
  }

  return inner;
}

const result = outer();

result();

// Output: 10

/*
DRY RUN:

1. outer() is called.
2. A variable count is created with value 10.
3. inner() is created.
4. outer() returns inner.
5. outer() finishes executing.
6. result stores the returned inner function.
7. result() executes inner().
8. inner() can still access count.

IMPORTANT:

The outer function has finished, but the inner function
still has access to its lexical environment.

This is a closure.

=========================================================
3. CLOSURES RETAIN AND MODIFY VARIABLES
=========================================================

A closure does not only read outer variables.

It can also modify them.

Example:
*/

function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

/*
DRY RUN:

First call:
count = 0
count++ -> 1
Returns 1

Second call:
count = 1
count++ -> 2
Returns 2

Third call:
count = 2
count++ -> 3
Returns 3

WHY DOES count NOT RESET TO ZERO?

Because the returned function retains access to the
same count variable created by createCounter().

The variable remains available through the closure.

=========================================================
4. CLOSURES AND PRIVATE VARIABLES
=========================================================

Closures can be used to create private state.

A variable declared inside a function cannot be directly
accessed from outside that function.

But the returned inner function can access and modify it.

Example:
*/

function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        return "Insufficient balance";
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);

console.log(account.getBalance()); // 1000
console.log(account.deposit(500)); // 1500
console.log(account.withdraw(200)); // 1300
console.log(account.getBalance()); // 1300

// console.log(account.balance);
// undefined

/*
WHY IS balance PRIVATE?

balance is declared inside createBankAccount().

The returned methods have access to it through closures.

External code cannot directly access the local variable.

This helps protect internal state.

=========================================================
5. CREATING INDEPENDENT CLOSURES
=========================================================

Every call to createCounter() creates a new local
execution environment.

Therefore, each returned function has its own count.

Example:
*/

function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counterOne = makeCounter();
const counterTwo = makeCounter();

console.log(counterOne()); // 1
console.log(counterOne()); // 2

console.log(counterTwo()); // 1

console.log(counterOne()); // 3
console.log(counterTwo()); // 2

/*
OUTPUT:

1
2
1
3
2

WHY?

counterOne retains the count created during the
first makeCounter() call.

counterTwo retains a different count created during
the second makeCounter() call.

They do not share the same local variable.

=========================================================
6. MULTIPLE INNER FUNCTIONS SHARING ONE VARIABLE
=========================================================

Multiple functions returned from the same outer function
can share access to the same variable.

Example:
*/

function createScore() {
  let score = 0;

  function increase() {
    score += 5;
    return score;
  }

  function decrease() {
    score -= 2;
    return score;
  }

  function getScore() {
    return score;
  }

  return {
    increase,
    decrease,
    getScore
  };
}

const player = createScore();

console.log(player.increase()); // 5
console.log(player.increase()); // 10
console.log(player.decrease()); // 8
console.log(player.getScore()); // 8

/*
All three inner functions share the same score variable.

They are separate functions but close over the same
lexical environment.

=========================================================
7. CLOSURES WITH LOOPS: let VS var
=========================================================

This is a very common JavaScript interview question.

Example using let:
*/

const functionsWithLet = [];

for (let i = 0; i < 3; i++) {
  functionsWithLet.push(function () {
    return i;
  });
}

console.log(functionsWithLet[0]()); // 0
console.log(functionsWithLet[1]()); // 1
console.log(functionsWithLet[2]()); // 2

/*
WHY?

let is block-scoped.

In a for loop using let, each iteration gets its own
binding for the loop variable.

Each closure remembers its iteration's value.

Example using var:
*/

const functionsWithVar = [];

for (var i = 0; i < 3; i++) {
  functionsWithVar.push(function () {
    return i;
  });
}

console.log(functionsWithVar[0]()); // 3
console.log(functionsWithVar[1]()); // 3
console.log(functionsWithVar[2]()); // 3

/*
WHY?

var is function-scoped, not block-scoped.

All three functions close over the same i variable.

The loop finishes when i becomes 3.

When the functions execute later, they all read
the current value of that same variable: 3.

IMPORTANT:

var is not always global.

Its scope depends on where it is declared:
- Inside a function: function-scoped.
- At the top level of a classic script: global-scoped.
- In an ES module: module-scoped.

=========================================================
8. NESTED FUNCTION SCOPE
=========================================================

An inner function can access variables from its outer
function.

But an outer function cannot access variables declared
only inside its inner function.

Example:
*/

function parent() {
  var x = 10;

  function child() {
    var y = 20;

    console.log(x);
    console.log(y);
  }

  child();

  console.log(x);

  // console.log(y);
  // ReferenceError: y is not defined
}

parent();

// Output:
// 10
// 20
// 10

/*
WHY?

child() can access:
- Its own variable y.
- The outer variable x.

parent() can access:
- Its own variable x.

parent() cannot access y because y belongs to child().

Scope access is not automatically reversed.

=========================================================
9. CLOSURES WITH RECURSION
=========================================================

A closure can allow recursive inner functions to share
one variable.

Example:
*/

function calculateTotal(n) {
  let result = 0;

  function add(current) {
    if (current === 0) {
      return;
    }

    result += current;

    add(current - 1);
  }

  add(n);

  return result;
}

console.log(calculateTotal(4));

// Output: 10

/*
DRY RUN:

calculateTotal(4)
    result = 0
    calls add(4)

add(4)
    result = 4
    calls add(3)

add(3)
    result = 7
    calls add(2)

add(2)
    result = 9
    calls add(1)

add(1)
    result = 10
    calls add(0)

add(0)
    Base condition.
    Returns.

calculateTotal() returns result = 10.

WHY CAN add() ACCESS result?

add() is declared inside calculateTotal().

It retains lexical access to result.

Every recursive call to add() updates the same
result variable.

=========================================================
10. PRACTICAL USE CASES OF CLOSURES
=========================================================

Closures are useful for:

1. Private variables:
   Keep internal state inaccessible to outside code.

2. Counters:
   Maintain a value between function calls.

3. Memoization:
   Store cached results in a variable retained by
   the returned function.

4. Event handlers:
   Remember information needed when an event occurs.

5. Function factories:
   Create functions with different configurations.

Example: Function factory
*/

function multiplyBy(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

/*
WHY?

double remembers multiplier = 2.

triple remembers multiplier = 3.

Both functions were created by the same outer function,
but each has its own closure environment.

=========================================================
11. COMMON INTERVIEW QUESTIONS
=========================================================

QUESTION 1:

What is a closure?

ANSWER:

A closure is a function together with access to its
surrounding lexical environment.

It allows a function to retain access to variables
from its outer scope even after the outer function
has finished executing.

QUESTION 2:

Does a closure copy the outer variable?

ANSWER:

No. A closure retains access to the variable binding.

If the variable changes, the closure can observe
the updated value.

QUESTION 3:

Why does let behave differently from var in loops?

ANSWER:

let is block-scoped and creates a separate loop
binding for each iteration.

var is function-scoped, so callbacks created in
the loop share the same variable binding.

QUESTION 4:

Can multiple closures share the same variable?

ANSWER:

Yes. Multiple inner functions created in the same
outer execution can share access to the same variable.

QUESTION 5:

Where are closures used in real applications?

ANSWER:

- Private state
- Event handlers
- Memoization
- Function factories
- Maintaining state between function calls

=========================================================
12. INTERVIEW PRACTICE
=========================================================

QUESTION 1: CLOSURE OUTPUT

function outer() {
  let value = 5;

  return function () {
    value += 3;
    return value;
  };
}

const result = outer();

console.log(result());
console.log(result());
console.log(result());

// Predict all three outputs.
// Explain why value does not reset.

---------------------------------------------------------

QUESTION 2: INDEPENDENT CLOSURES

function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const first = createCounter();
const second = createCounter();

console.log(first());
console.log(first());
console.log(second());
console.log(first());
console.log(second());

// Predict all five outputs.
// Explain why the counters are independent.

---------------------------------------------------------

QUESTION 3: let VS var

const callbacks = [];

for (let i = 0; i < 4; i++) {
  callbacks.push(() => i);
}

console.log(callbacks.map(callback => callback()));

// Predict the output.
// Explain how each closure accesses i.

---------------------------------------------------------

QUESTION 4: SHARED VARIABLE

function outer() {
  let number = 10;

  function add() {
    number += 5;
  }

  function subtract() {
    number -= 2;
  }

  add();
  subtract();
  add();

  return number;
}

console.log(outer());

// Predict the output.
// Dry-run each modification.

=========================================================
13. KEY TAKEAWAYS
=========================================================

1. Lexical scope depends on where a function is written.

2. A closure retains access to its surrounding variables.

3. Closures can read and modify outer variables.

4. The outer function does not need to remain active
   for its returned inner function to access those
   variables.

5. Each outer function call can create an independent
   closure environment.

6. Multiple inner functions can share the same variable.

7. let creates a separate binding for each loop iteration.

8. var is function-scoped and closures in the loop
   share its binding.

9. Closures are useful for private state, counters,
   memoization, event handlers, and function factories.

=========================================================
END OF FILE 03
=========================================================
*/
