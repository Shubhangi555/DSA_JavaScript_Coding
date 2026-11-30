/*
=========================================================
MODULE 2 - SECTION 2.12
REFERENCES, MUTATION, SHALLOW COPY AND DEEP COPY
=========================================================

Topics:
1. Primitive values vs reference values
2. Object and array references
3. Mutation vs reassignment
4. const with objects and arrays
5. Object identity and equality
6. Shallow copy
7. Spread operator
8. Object.assign()
9. Nested object references
10. Deep copy using structuredClone()
11. JSON deep-copy limitations
12. Immutability
13. Backtracking reference trap

Purpose:
Understand how JavaScript stores and copies data.
Important for DSA, React and technical interviews.
*/


// =======================================================
// 1. PRIMITIVE VALUES VS REFERENCE VALUES
// =======================================================

// Primitive values include:
// string, number, boolean, null, undefined, symbol, bigint.

// Primitive assignment copies the value.

let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20


// Objects and arrays are reference values.
// Assignment copies the reference, not the object itself.

let arr1 = [10, 20, 30];
let arr2 = arr1;

arr2.push(40);

console.log(arr1); // [10, 20, 30, 40]
console.log(arr2); // [10, 20, 30, 40]


// =======================================================
// 2. MUTATION VS REASSIGNMENT
// =======================================================

// Both variables initially refer to the same array.

let first = [1, 2, 3];
let second = first;

// Mutation changes the shared array.
second[0] = 100;

console.log(first);  // [100, 2, 3]
console.log(second); // [100, 2, 3]


// Reassignment changes only the variable's reference.

first = [7, 8, 9];

console.log(first);  // [7, 8, 9]
console.log(second); // [100, 2, 3]


// =======================================================
// 3. OBJECT REFERENCES
// =======================================================

let user1 = {
  name: "Alex"
};

let user2 = user1;

// Both refer to the same object.
user2.name = "John";

console.log(user1.name); // John
console.log(user2.name); // John


// Reassigning user2 does not affect user1.

user2 = {
  name: "Sam"
};

console.log(user1.name); // John
console.log(user2.name); // Sam


// =======================================================
// 4. OBJECT IDENTITY AND EQUALITY
// =======================================================

// Objects are compared by reference identity,
// not by their property contents.

const x = { age: 25 };
const y = { age: 25 };
const z = x;

console.log(x === y); // false
console.log(x === z); // true
console.log(y === z); // false


// Two arrays with the same elements are still
// different objects.

const arrA = [1, 2];
const arrB = [1, 2];
const arrC = arrA;

console.log(arrA === arrB); // false
console.log(arrA === arrC); // true


// =======================================================
// 5. CONST WITH OBJECTS AND ARRAYS
// =======================================================

// const prevents reassignment of the variable.
// It does NOT prevent mutation of the object.

const numbers = [10, 20, 30];

numbers.push(40);
numbers[0] = 100;

console.log(numbers); // [100, 20, 30, 40]


// This would throw TypeError:
//
// numbers = [1, 2, 3];


// Object property mutation is also allowed.

const person = {
  name: "Alex",
  age: 25
};

person.age = 26;

console.log(person.age); // 26


// Replacing a property is also allowed.

person.address = {
  city: "Mumbai"
};

person.address = {
  city: "Pune"
};

console.log(person.address.city); // Pune


// This would throw TypeError:
//
// person = { name: "John" };


// =======================================================
// 6. SHALLOW COPY
// =======================================================

// A shallow copy creates a new outer array.
// Top-level primitive values are copied independently.

let originalArray = [10, 20, 30];

let copiedArray = [...originalArray];

copiedArray[0] = 100;

console.log(originalArray); // [10, 20, 30]
console.log(copiedArray);   // [100, 20, 30]


// Array slice() also creates a shallow copy.

let sliceCopy = originalArray.slice();

sliceCopy.push(40);

console.log(originalArray); // [10, 20, 30]
console.log(sliceCopy);     // [10, 20, 30, 40]


// =======================================================
// 7. SHALLOW COPY OF OBJECTS
// =======================================================

// Object spread creates a new outer object.

let originalUser = {
  name: "Alex",
  age: 25
};

let copiedUser = { ...originalUser };

copiedUser.name = "John";

console.log(originalUser.name); // Alex
console.log(copiedUser.name);   // John


// Object.assign() also creates a shallow copy.

let assignCopy = Object.assign({}, originalUser);

assignCopy.age = 30;

console.log(originalUser.age); // 25
console.log(assignCopy.age);   // 30


// =======================================================
// 8. NESTED OBJECTS AND SHALLOW COPY
// =======================================================

// Important:
// Spread copies the outer object,
// but nested objects are still shared.

let original = {
  name: "Alex",
  address: {
    city: "Mumbai"
  }
};

let copy = { ...original };

copy.name = "John";

// Both objects share the same address object.
copy.address.city = "Pune";

console.log(original.name);         // Alex
console.log(copy.name);             // John

console.log(original.address.city); // Pune
console.log(copy.address.city);     // Pune


// =======================================================
// 9. REPLACING A NESTED REFERENCE
// =======================================================

let a = {
  user: {
    name: "Alex"
  }
};

let b = { ...a };

// Replacing the nested object reference.
b.user = {
  name: "John"
};

console.log(a.user.name); // Alex
console.log(b.user.name); // John


// Another example: mutation followed by reassignment.

let originalProfile = {
  profile: {
    age: 25
  }
};

let copiedProfile = { ...originalProfile };

// Mutates the shared nested object.
copiedProfile.profile.age = 30;

// Replaces only copiedProfile's nested reference.
copiedProfile.profile = {
  age: 40
};

console.log(originalProfile.profile.age); // 30
console.log(copiedProfile.profile.age);  // 40


// =======================================================
// 10. DEEP COPY USING structuredClone()
// =======================================================

// Deep copy creates independent copies of nested objects.

let originalData = {
  name: "Alex",
  address: {
    city: "Mumbai"
  }
};

let deepCopy = structuredClone(originalData);

deepCopy.name = "John";
deepCopy.address.city = "Pune";

console.log(originalData.name);         // Alex
console.log(originalData.address.city); // Mumbai

console.log(deepCopy.name);         // John
console.log(deepCopy.address.city); // Pune


// structuredClone() supports various structured data,
// including arrays, objects, Map, Set, Date and cycles.

// Functions and DOM nodes cannot be cloned.
// Class instances do not retain their original
// prototype behaviour.


// =======================================================
// 11. JSON DEEP COPY
// =======================================================

// Older deep-copy approach:

let jsonOriginal = {
  name: "Alex",
  age: 25
};

let jsonCopy = JSON.parse(
  JSON.stringify(jsonOriginal)
);

jsonCopy.name = "John";

console.log(jsonOriginal.name); // Alex
console.log(jsonCopy.name);     // John


// Limitations of JSON copying:
//
// - Functions are lost.
// - undefined properties are omitted.
// - Date objects become strings.
// - Map and Set are not preserved.
// - NaN and Infinity become null.
// - Circular references cause an error.
//
// Prefer structuredClone() for supported data types.


// =======================================================
// 12. IMMUTABILITY
// =======================================================

// Immutability means avoiding modification of
// the original data.
// Instead, create a new object or array.

const user = {
  name: "Alex",
  age: 25
};

// Instead of changing user.age directly:
const updatedUser = {
  ...user,
  age: 26
};

console.log(user.age);        // 25
console.log(updatedUser.age); // 26


// Immutable array update using map().

const originalNumbers = [10, 20, 30];

const updatedNumbers = originalNumbers.map((num) =>
  num === 20 ? 200 : num
);

console.log(originalNumbers); // [10, 20, 30]
console.log(updatedNumbers);  // [10, 200, 30]


// filter() creates a new array.

const filteredNumbers = originalNumbers.filter(
  (num) => num !== 20
);

console.log(filteredNumbers); // [10, 30]


// sort() mutates the original array.

const scores = [30, 10, 20];

scores.sort((a, b) => a - b);

console.log(scores); // [10, 20, 30]


// toSorted() returns a new sorted array.
// Available in modern JavaScript environments.

const marks = [30, 10, 20];

const sortedMarks = marks.toSorted((a, b) => a - b);

console.log(marks);       // [30, 10, 20]
console.log(sortedMarks); // [10, 20, 30]


// =======================================================
// 13. BACKTRACKING REFERENCE TRAP
// =======================================================

// Incorrect:
// Pushing the same mutable path reference.

function wrongBacktracking() {
  const result = [];
  const path = [];

  path.push(1);
  result.push(path);

  path.push(2);
  result.push(path);

  path.pop();
  path.pop();

  return result;
}

console.log(wrongBacktracking());
// [[], []]


// Correct:
// Store a snapshot using [...path].

function correctBacktracking() {
  const result = [];
  const path = [];

  path.push(1);
  result.push([...path]);

  path.push(2);
  result.push([...path]);

  path.pop();
  path.pop();

  return result;
}

console.log(correctBacktracking());
// [[1], [1, 2]]


// =======================================================
// 14. FINAL CHECKS
// =======================================================

console.assert(a.user.name === "Alex");

console.assert(original.name === "Alex");
console.assert(original.address.city === "Pune");

console.assert(deepCopy.name === "John");
console.assert(deepCopy.address.city === "Pune");

console.assert(originalProfile.profile.age === 30);
console.assert(copiedProfile.profile.age === 40);

console.assert(user.age === 25);
console.assert(updatedUser.age === 26);

console.assert(
  JSON.stringify(correctBacktracking()) ===
  JSON.stringify([[1], [1, 2]])
);

console.log("References and copying section completed!");
