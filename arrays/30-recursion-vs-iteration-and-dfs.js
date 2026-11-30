
/*
=========================================================
SECTION: RECURSION AND CLOSURES
FILE 05: RECURSION VS ITERATION AND DFS
=========================================================

TOPICS:
1. Recursion vs iteration
2. Converting recursion into iteration
3. Understanding the stack data structure
4. push() and pop()
5. Using an explicit stack
6. What is tree traversal?
7. What is Depth-First Search (DFS)?
8. Recursive preorder traversal
9. Iterative preorder traversal
10. Why do we push children in reverse order?
11. Recursive vs iterative DFS
12. Interview practice

=========================================================
1. RECURSION VS ITERATION
=========================================================

Recursion:
A function calls itself until a base condition is met.

Iteration:
A loop repeats instructions until a condition becomes false.

Both can solve many of the same problems.

Example:

Calculate the sum of numbers from 1 to n.

Recursive approach:
*/

function recursiveSum(n) {
  if (n === 0) {
    return 0;
  }

  return n + recursiveSum(n - 1);
}

console.log(recursiveSum(4));

// Output: 10

/*
DRY RUN:

recursiveSum(4)
    4 + recursiveSum(3)

recursiveSum(3)
    3 + recursiveSum(2)

recursiveSum(2)
    2 + recursiveSum(1)

recursiveSum(1)
    1 + recursiveSum(0)

recursiveSum(0)
    Returns 0

Returning:

1 + 0 = 1
2 + 1 = 3
3 + 3 = 6
4 + 6 = 10

=========================================================
2. CONVERTING RECURSION INTO ITERATION
=========================================================

We can solve the same problem using a loop.

*/
function iterativeSum(n) {
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  return sum;
}

console.log(iterativeSum(4));

// Output: 10

/*
COMPARISON:

Recursive:
- Uses function calls.
- Uses the call stack.
- Needs a base condition.

Iterative:
- Uses loops.
- Does not create a new function call for every iteration.
- Uses loop conditions.

COMPLEXITY:

Recursive sum:
Time: O(n)
Call stack: O(n)

Iterative sum:
Time: O(n)
Extra space: O(1)

=========================================================
3. UNDERSTANDING THE STACK DATA STRUCTURE
=========================================================

A stack follows LIFO:

Last In, First Out.

Think of a stack of plates.

The last plate placed on top is the first plate
you remove.

JavaScript arrays can be used as stacks.

Important methods:

push() -> Adds an element to the top.
pop()  -> Removes and returns the top element.

Example:
*/

const stack = [];

stack.push(1);
stack.push(2);
stack.push(3);

console.log(stack); // [1, 2, 3]

console.log(stack.pop()); // 3
console.log(stack.pop()); // 2
console.log(stack.pop()); // 1

console.log(stack); // []

/*
DRY RUN:

Initially:
stack = []

push(1):
stack = [1]

push(2):
stack = [1, 2]

push(3):
stack = [1, 2, 3]

pop():
Removes 3.

pop():
Removes 2.

pop():
Removes 1.

The last inserted item is removed first.

=========================================================
4. USING AN EXPLICIT STACK
=========================================================

When we replace recursive calls with our own stack,
we call it an explicit stack.

Why?

Because instead of allowing JavaScript to manage
recursive function calls on the call stack, we manage
the pending work ourselves.

Example:

Print numbers from n down to 1 using a stack.
*/

function printNumbersUsingStack(n) {
  const stack = [];

  for (let i = n; i >= 1; i--) {
    stack.push(i);
  }

  while (stack.length > 0) {
    console.log(stack.pop());
  }
}

printNumbersUsingStack(3);

// Output:
// 1
// 2
// 3

/*
Notice:

We push 3, 2, 1.

The last inserted value is 1.

Therefore, pop() prints 1 first.

=========================================================
5. WHAT IS TREE TRAVERSAL?
=========================================================

A tree is a non-linear data structure made up of nodes.

Each node can contain:
- A value.
- References to child nodes.

Example tree:

             1
           /   \
          2     3
         /
        4

JavaScript representation:
*/

const tree = {
  value: 1,
  children: [
    {
      value: 2,
      children: [
        {
          value: 4,
          children: []
        }
      ]
    },
    {
      value: 3,
      children: []
    }
  ]
};

/*
Tree traversal means visiting the nodes of a tree
in a particular order.

Some common traversal types:

1. Preorder:
   Visit current node, then its children.

2. Inorder:
   Left subtree, current node, right subtree.
   Commonly used with binary trees.

3. Postorder:
   Visit children before current node.

This file focuses on preorder DFS.

=========================================================
6. WHAT IS DEPTH-FIRST SEARCH (DFS)?
=========================================================

Depth-First Search explores one branch as deeply as
possible before moving to another branch.

For our tree:

             1
           /   \
          2     3
         /
        4

Preorder DFS:

1 -> 2 -> 4 -> 3

We first visit node 1.

Then explore the branch through node 2.

Then visit node 4.

After that branch finishes, visit node 3.

=========================================================
7. RECURSIVE PREORDER TRAVERSAL
=========================================================

Approach:

1. Visit the current node.
2. Process each child recursively.

*/
function preorderRecursive(root) {
  const result = [];

  function visit(node) {
    result.push(node.value);

    for (const child of node.children) {
      visit(child);
    }
  }

  visit(root);

  return result;
}

console.log(preorderRecursive(tree));

// Output: [1, 2, 4, 3]

/*
DRY RUN:

visit(1)
    result = [1]

    First child: 2

    visit(2)
        result = [1, 2]

        First child: 4

        visit(4)
            result = [1, 2, 4]

            No children.
            Return.

    Back to visit(2)
        No more children.
        Return.

Back to visit(1)
    Next child: 3

    visit(3)
        result = [1, 2, 4, 3]

        No children.
        Return.

Return result.

IMPORTANT:

The inner visit() function accesses result from
preorderRecursive().

This works through a closure.

All recursive calls update the same result array.

=========================================================
8. ITERATIVE PREORDER TRAVERSAL
=========================================================

Now we will solve the same problem without recursion.

We will use an explicit stack.

*/
function preorderIterative(root) {
  const result = [];
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    result.push(node.value);

    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return result;
}

console.log(preorderIterative(tree));

// Output: [1, 2, 4, 3]

/*
UNDERSTANDING THE CODE:

const result = [];

Stores the traversal output.

const stack = [root];

Starts with the root node.

while (stack.length > 0)

Continue while there are nodes to process.

const node = stack.pop();

Remove the top node from the stack.

result.push(node.value);

Visit the current node.

for (let i = node.children.length - 1; i >= 0; i--) {
    stack.push(node.children[i]);
}

Push the children onto the stack in reverse order.

=========================================================
9. COMPLETE DRY RUN OF ITERATIVE DFS
=========================================================

Initial tree:

             1
           /   \
          2     3
         /
        4

Initial state:

result = []
stack = [1]

STEP 1:

Pop node 1.

result = [1]

Children of node 1:
[2, 3]

Push them in reverse order:

Push 3.
Push 2.

stack = [3, 2]

Remember:
The rightmost array element is the top of the stack.

STEP 2:

Pop node 2.

result = [1, 2]

Children of node 2:
[4]

Push 4.

stack = [3, 4]

STEP 3:

Pop node 4.

result = [1, 2, 4]

Node 4 has no children.

stack = [3]

STEP 4:

Pop node 3.

result = [1, 2, 4, 3]

Node 3 has no children.

stack = []

STEP 5:

stack.length is 0.

The while loop stops.

Final result:

[1, 2, 4, 3]

=========================================================
10. WHY DO WE PUSH CHILDREN IN REVERSE ORDER?
=========================================================

This is a very important interview concept.

Our tree has children:

[2, 3]

We want to visit node 2 before node 3.

But a stack follows LIFO.

If we push children in normal order:

Push 2.
Push 3.

Stack = [2, 3]

pop() removes 3 first.

That gives the wrong traversal order.

Instead, push in reverse order:

Push 3.
Push 2.

Stack = [3, 2]

Now pop() removes 2 first.

Then 3.

This preserves left-to-right preorder traversal.

=========================================================
11. WHAT IF WE PUSH CHILDREN IN NORMAL ORDER?
=========================================================

Example:
*/

function preorderIterativeWrong(root) {
  const result = [];
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    result.push(node.value);

    for (let i = 0; i < node.children.length; i++) {
      stack.push(node.children[i]);
    }
  }

  return result;
}

console.log(preorderIterativeWrong(tree));

// Output: [1, 3, 2, 4]

/*
WHY?

Node 1 has children [2, 3].

We push 2 first and 3 second.

Because of LIFO, 3 is popped first.

Therefore, node 3 is visited before node 2.

=========================================================
12. RECURSIVE VS ITERATIVE DFS
=========================================================

Recursive DFS:

- Uses recursive function calls.
- Uses JavaScript's call stack.
- Often shorter and easier to understand.

Iterative DFS:

- Uses an explicit stack.
- We control push() and pop().
- Avoids growing the JavaScript call stack through
  recursive calls.

COMPLEXITY:

For a tree with n nodes:

Recursive DFS:
Time: O(n)
Auxiliary space: O(h) for the call stack,
where h is the tree height.
Output array: O(n).

Iterative DFS:
Time: O(n)
Auxiliary space: O(w) for the explicit stack,
where w is the maximum number of pending nodes.
Output array: O(n).

Worst-case auxiliary space can be O(n) for either
approach, depending on tree shape.

IMPORTANT:

An explicit stack does not eliminate memory usage.

It replaces recursive call-stack usage with a stack
that we manage ourselves.

=========================================================
13. WHEN SHOULD WE USE ITERATIVE DFS?
=========================================================

Use iterative DFS when:

1. The tree or graph can be very deep.
2. Recursive calls may exceed the call-stack limit.
3. You need explicit control over pending nodes.
4. You want to avoid recursive function calls.

Use recursive DFS when:

1. The structure is not excessively deep.
2. The recursive solution is easier to understand.
3. The problem naturally fits recursive logic.

=========================================================
14. INTERVIEW PRACTICE
=========================================================

QUESTION 1: STACK

const numbers = [];

numbers.push(10);
numbers.push(20);
numbers.push(30);

console.log(numbers.pop());
console.log(numbers.pop());
console.log(numbers.pop());

// Predict the output.
// Explain LIFO.

---------------------------------------------------------

QUESTION 2: RECURSION VS ITERATION

function calculate(n) {
  if (n === 0) {
    return 0;
  }

  return n + calculate(n - 1);
}

console.log(calculate(5));

// Predict the output.
// How many recursive calls happen, including base case?

---------------------------------------------------------

QUESTION 3: ITERATIVE DFS

const sampleTree = {
  value: 1,
  children: [
    { value: 2, children: [] },
    { value: 3, children: [] }
  ]
};

function traverse(root) {
  const result = [];
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    result.push(node.value);

    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return result;
}

console.log(traverse(sampleTree));

// Predict the output.
// Explain why node 2 is visited before node 3.

---------------------------------------------------------

QUESTION 4: PUSH ORDER

If we push children from left to right into a stack,
which child will be popped first?

Explain why reversing the push order changes
the traversal result.

=========================================================
15. KEY TAKEAWAYS
=========================================================

1. Recursion uses the JavaScript call stack.

2. Iteration uses loops.

3. A stack follows LIFO.

4. push() adds an item to the top.

5. pop() removes the top item.

6. An explicit stack can replace recursive calls.

7. DFS explores one branch deeply before another.

8. Preorder visits the current node before its children.

9. Reverse child insertion preserves left-to-right
   traversal when using a LIFO stack.

10. Recursive and iterative DFS both take O(n) time
    for a tree with n nodes.

11. Iterative DFS avoids recursive call-stack growth,
    but still requires stack memory.

=========================================================
END OF FILE 05
=========================================================
*/
