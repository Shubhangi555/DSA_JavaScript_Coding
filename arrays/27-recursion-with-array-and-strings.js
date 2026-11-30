
/*
=========================================================
SECTION: RECURSION AND CLOSURES
FILE 02: RECURSION WITH ARRAYS AND STRINGS
=========================================================

TOPICS:
1. Recursion with arrays
2. Sum of array elements using slice()
3. Optimized array recursion using index
4. Count array elements
5. Find an element in an array
6. Recursion with strings
7. Count characters
8. Reverse a string
9. Palindrome checking
10. Time and space complexity
11. Interview practice

=========================================================
1. RECURSION WITH ARRAYS
=========================================================

We can solve array problems recursively by processing
one element at a time.

For example:

[10, 20, 30]

We can:
1. Process the first element.
2. Recursively process the remaining elements.
3. Stop when no elements remain.

=========================================================
2. SUM OF ARRAY ELEMENTS USING slice()
=========================================================

Problem:

Find the sum of all elements in an array.

Example:

[10, 20, 30]

10 + 20 + 30 = 60

Basic recursive approach:
*/

function sumArrayBasic(numbers) {
  // Base condition: no elements remain.
  if (numbers.length === 0) {
    return 0;
  }

  // Add the first element to the sum of remaining elements.
  return numbers[0] + sumArrayBasic(numbers.slice(1));
}

console.log(sumArrayBasic([10, 20, 30]));

// Output: 60

/*
DRY RUN:

sumArrayBasic([10, 20, 30])
    10 + sumArrayBasic([20, 30])

sumArrayBasic([20, 30])
    20 + sumArrayBasic([30])

sumArrayBasic([30])
    30 + sumArrayBasic([])

sumArrayBasic([])
    Returns 0

RETURNING:

sumArrayBasic([30]) = 30 + 0 = 30

sumArrayBasic([20, 30]) = 20 + 30 = 50

sumArrayBasic([10, 20, 30]) = 10 + 50 = 60

IMPORTANT:

slice(1) creates a new array containing all elements
after index 0.

For example:

[10, 20, 30].slice(1)
Result: [20, 30]

[20, 30].slice(1)
Result: [30]

This creates new arrays repeatedly.

COMPLEXITY:

Time: O(n²) because each slice copies the remaining
elements, resulting in repeated copying.

Call stack: O(n)

Cumulative temporary array allocations: O(n²)

=========================================================
3. OPTIMIZED ARRAY RECURSION USING INDEX
=========================================================

We can avoid creating new arrays using an index.

Instead of removing the first element, we move
the index forward.

Example:

numbers = [10, 20, 30]

index = 0 -> 10
index = 1 -> 20
index = 2 -> 30
index = 3 -> base condition

*/
function sumArrayOptimized(numbers, index = 0) {
  if (index === numbers.length) {
    return 0;
  }

  return numbers[index] + sumArrayOptimized(numbers, index + 1);
}

console.log(sumArrayOptimized([10, 20, 30]));

// Output: 60

/*
DRY RUN:

sumArrayOptimized([10,20,30], 0)
    10 + sumArrayOptimized(numbers, 1)

sumArrayOptimized(numbers, 1)
    20 + sumArrayOptimized(numbers, 2)

sumArrayOptimized(numbers, 2)
    30 + sumArrayOptimized(numbers, 3)

sumArrayOptimized(numbers, 3)
    index === numbers.length
    Returns 0

RETURNING:

30 + 0 = 30
20 + 30 = 50
10 + 50 = 60

COMPLEXITY:

Time: O(n)
Call stack: O(n)
Extra array-copying space: O(1)

The recursive call moves to the next index.
It does not create a new array.

=========================================================
4. COUNT ARRAY ELEMENTS USING RECURSION
=========================================================

Problem:

Count how many elements are present in an array.

Example:

[5, 10, 15, 20]

Answer: 4

*/
function countArrayElements(numbers, index = 0) {
  if (index === numbers.length) {
    return 0;
  }

  return 1 + countArrayElements(numbers, index + 1);
}

console.log(countArrayElements([5, 10, 15, 20]));

// Output: 4

/*
DRY RUN:

index 0 -> 1 + count(index 1)
index 1 -> 1 + count(index 2)
index 2 -> 1 + count(index 3)
index 3 -> 1 + count(index 4)
index 4 -> return 0

RETURNING:

index 3 -> 1
index 2 -> 2
index 1 -> 3
index 0 -> 4

=========================================================
5. FIND AN ELEMENT IN AN ARRAY
=========================================================

Problem:

Check whether a particular value exists in an array.

Example:

numbers = [10, 20, 30, 40]
target = 30

We compare the current element with the target.

If it matches, return true.

Otherwise, move to the next index.

If we reach the end, return false.

*/
function searchArray(numbers, target, index = 0) {
  if (index === numbers.length) {
    return false;
  }

  if (numbers[index] === target) {
    return true;
  }

  return searchArray(numbers, target, index + 1);
}

console.log(searchArray([10, 20, 30, 40], 30));
// true

console.log(searchArray([10, 20, 30, 40], 50));
// false

/*
COMPLEXITY:

Best case: O(1), if the first element matches.
Worst case: O(n), if the target is last or absent.
Call stack: O(n) in the worst case.

=========================================================
6. RECURSION WITH STRINGS
=========================================================

A string can also be processed one character at a time.

Example:

"JAVA"

Characters:

J -> index 0
A -> index 1
V -> index 2
A -> index 3

We can use:
- slice() to create smaller strings.
- An index to move through the original string.

=========================================================
7. COUNT CHARACTERS USING slice()
=========================================================

Problem:

Count the number of characters in a string.

*/
function countCharactersBasic(str) {
  if (str === "") {
    return 0;
  }

  return 1 + countCharactersBasic(str.slice(1));
}

console.log(countCharactersBasic("JAVA"));

// Output: 4

/*
DRY RUN:

countCharactersBasic("JAVA")
    1 + countCharactersBasic("AVA")

countCharactersBasic("AVA")
    1 + countCharactersBasic("VA")

countCharactersBasic("VA")
    1 + countCharactersBasic("A")

countCharactersBasic("A")
    1 + countCharactersBasic("")

countCharactersBasic("")
    Returns 0

RETURNING:

1 + 0 = 1
1 + 1 = 2
1 + 2 = 3
1 + 3 = 4

COMPLEXITY:

Time: O(n²) due to repeated string slicing and copying.
Call stack: O(n).

=========================================================
8. OPTIMIZED CHARACTER COUNT USING INDEX
=========================================================

Instead of creating smaller strings, use an index.

*/
function countCharactersOptimized(str, index = 0) {
  if (index === str.length) {
    return 0;
  }

  return 1 + countCharactersOptimized(str, index + 1);
}

console.log(countCharactersOptimized("JAVA"));

// Output: 4

/*
DRY RUN:

"JAVA"

index 0 -> J
index 1 -> A
index 2 -> V
index 3 -> A
index 4 -> base condition

Each recursive call adds 1.

Total: 4

COMPLEXITY:

Time: O(n)
Call stack: O(n)
Extra string-copying space: O(1)

NOTE:

JavaScript string length counts UTF-16 code units.
For some Unicode characters, such as certain emoji,
str.length may not equal the number of visible characters.

=========================================================
9. REVERSE A STRING USING RECURSION
=========================================================

Problem:

Reverse the given string.

Input: "CAT"
Output: "TAC"

Approach:

1. Take the first character.
2. Recursively reverse the remaining string.
3. Add the first character at the END.

*/
function reverseStringBasic(str) {
  if (str === "") {
    return "";
  }

  return reverseStringBasic(str.slice(1)) + str[0];
}

console.log(reverseStringBasic("CAT"));

// Output: TAC

/*
DRY RUN:

reverseStringBasic("CAT")
    reverseStringBasic("AT") + "C"

reverseStringBasic("AT")
    reverseStringBasic("T") + "A"

reverseStringBasic("T")
    reverseStringBasic("") + "T"

reverseStringBasic("")
    Returns ""

RETURNING:

"" + "T" = "T"

"T" + "A" = "TA"

"TA" + "C" = "TAC"

IMPORTANT:

Notice where str[0] is placed.

We add it AFTER the recursive result.

That is why the string gets reversed.

If we write:

return str[0] + reverseStringBasic(str.slice(1));

The original character order is preserved instead.

EXAMPLE:

"C" + "AT" = "CAT"

COMPLEXITY:

Time: O(n²) in this implementation because of
repeated slicing and string concatenation.

Call stack: O(n).

=========================================================
10. REVERSE A STRING USING INDEX
=========================================================

We can avoid slicing by starting from the last index.

For "CODE":

C -> index 0
O -> index 1
D -> index 2
E -> index 3

Start at index 3 and move backwards.

*/
function reverseStringOptimized(str, index = str.length - 1) {
  if (index < 0) {
    return "";
  }

  return str[index] + reverseStringOptimized(str, index - 1);
}

console.log(reverseStringOptimized("CODE"));

// Output: EDOC

/*
DRY RUN:

reverseStringOptimized("CODE", 3)
    "E" + reverseStringOptimized("CODE", 2)

reverseStringOptimized("CODE", 2)
    "D" + reverseStringOptimized("CODE", 1)

reverseStringOptimized("CODE", 1)
    "O" + reverseStringOptimized("CODE", 0)

reverseStringOptimized("CODE", 0)
    "C" + reverseStringOptimized("CODE", -1)

index = -1
    Returns ""

RETURNING:

"C" + "" = "C"
"O" + "C" = "OC"
"D" + "OC" = "DOC"
"E" + "DOC" = "EDOC"

TOTAL CALLS: 5

Four character calls + one base-case call.

COMPLEXITY:

Time: O(n) for character traversal, excluding the
cost of building the resulting strings.

Call stack: O(n).

=========================================================
11. PALINDROME CHECKING USING RECURSION
=========================================================

A palindrome is a word that reads the same forwards
and backwards.

Examples:

"LEVEL" -> palindrome
"MADAM" -> palindrome
"HELLO" -> not a palindrome

BASIC APPROACH:

1. Reverse the string.
2. Compare the reversed string with the original.

*/
function isPalindromeBasic(str) {
  const reversed = reverseStringBasic(str);

  return str === reversed;
}

console.log(isPalindromeBasic("LEVEL"));
// true

console.log(isPalindromeBasic("HELLO"));
// false

/*
This approach creates a reversed string.

We can also solve this using two pointers.

=========================================================
12. OPTIMIZED PALINDROME USING TWO POINTERS
=========================================================

Two pointers:

left  -> starts at the beginning.
right -> starts at the end.

Compare both characters.

If they match:
- Move left forward.
- Move right backward.

If they do not match:
- Return false immediately.

Base condition:

When left >= right, all required comparisons passed.
Return true.

*/
function isPalindromeOptimized(str, left = 0, right = str.length - 1) {
  if (left >= right) {
    return true;
  }

  if (str[left] !== str[right]) {
    return false;
  }

  return isPalindromeOptimized(str, left + 1, right - 1);
}

console.log(isPalindromeOptimized("LEVEL"));
// true

console.log(isPalindromeOptimized("HELLO"));
// false

/*
DRY RUN: "LEVEL"

left = 0, right = 4
str[0] = L
str[4] = L
Match.

Next call:

left = 1, right = 3
str[1] = E
str[3] = E
Match.

Next call:

left = 2, right = 2

left >= right
Return true.

DRY RUN: "ABCA"

left = 0, right = 3
A === A
Match.

Next call:

left = 1, right = 2
B !== C
Return false.

No more recursive calls are needed.

COMPLEXITY:

Time: O(n) worst case.
Call stack: O(n).
No separate reversed string is created.

=========================================================
13. COMPARISON: BASIC VS INDEX-BASED APPROACH
=========================================================

Problem             Basic approach       Index approach

Array sum           slice(1)             index + 1
Character count     slice(1)             index + 1
String reverse      slice(1)             index - 1
Palindrome          reverse + compare    two pointers

Why prefer index-based recursion?

1. Avoid repeatedly copying smaller arrays or strings.
2. Usually improves time complexity.
3. Uses the original input.
4. Makes the movement through the input explicit.

IMPORTANT:

Index-based recursion still uses the call stack.

Optimized does not mean constant stack space.

=========================================================
14. INTERVIEW PRACTICE
=========================================================

QUESTION 1: ARRAY SUM

function calculate(numbers, index = 0) {
  if (index === numbers.length) {
    return 0;
  }

  return numbers[index] * 2 + calculate(numbers, index + 1);
}

console.log(calculate([5, 10, 15]));

// Predict the output.
// How many function calls happen, including the base case?

---------------------------------------------------------

QUESTION 2: CHARACTER COUNT

function count(str, index = 0) {
  if (index === str.length) {
    return 0;
  }

  return 2 + count(str, index + 1);
}

console.log(count("CODE"));

// Predict the output.
// How many calls happen, including the base case?

---------------------------------------------------------

QUESTION 3: STRING REVERSE

function reverse(str) {
  if (str === "") {
    return "";
  }

  return reverse(str.slice(1)) + str[0];
}

console.log(reverse("DOG"));

// Predict the output.
// Explain what happens during the returning phase.

---------------------------------------------------------

QUESTION 4: PALINDROME

function check(str, left = 0, right = str.length - 1) {
  if (left >= right) {
    return true;
  }

  if (str[left] !== str[right]) {
    return false;
  }

  return check(str, left + 1, right - 1);
}

console.log(check("ABCA"));

// Which two characters are compared first?
// At which comparison does the function return false?
// How many calls happen?

=========================================================
15. KEY TAKEAWAYS
=========================================================

1. Recursion can process arrays and strings one
   element or character at a time.

2. slice() creates a new array or string.

3. Repeated slicing can increase time complexity.

4. Index-based recursion avoids repeated slicing.

5. String reversal depends on where the current
   character is placed in the return expression.

6. A palindrome can be checked with two pointers.

7. Index-based recursion still consumes call-stack space.

8. Always identify:
   - Base condition
   - Current element
   - Recursive progress
   - Return expression
   - Time complexity
   - Space complexity

=========================================================
END OF FILE 02
=========================================================
*/
