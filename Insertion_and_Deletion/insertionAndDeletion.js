/*
========================================================
MODULE 3: ARRAYS AND STRINGS
SECTION 3.2: INSERTION AND DELETION
========================================================

Topics:
1. Insert at a given index
2. Delete at a given index
3. Insert at the end using push()
4. Delete at the end using pop()
5. Unordered deletion using swap-with-last
6. Batch deletion using read/write pointers
7. Time and space complexity
========================================================
*/


// ------------------------------------------------------
// 1. INSERT AT A GIVEN INDEX
// Shift existing elements RIGHT to create space.
//
// Example:
// [10, 20, 40, 50]
// Insert 30 at index 2
// Result: [10, 20, 30, 40, 50]
// ------------------------------------------------------

function insertAt(arr, index, value) {

  // Valid insertion indexes: 0 to arr.length
  if (index < 0 || index > arr.length) {
    throw new RangeError("Index out of range");
  }

  // Create one extra slot at the end
  arr.push(undefined);

  // Shift elements from RIGHT to LEFT
  for (let k = arr.length - 1; k > index; k--) {
    arr[k] = arr[k - 1];
  }

  // Insert the new value
  arr[index] = value;

  return arr;
}


// Example:
const insertArray = [10, 20, 40, 50];

console.log(insertAt(insertArray, 2, 30));
// Output: [10, 20, 30, 40, 50]


// ------------------------------------------------------
// 2. DELETE AT A GIVEN INDEX
// Shift existing elements LEFT to fill the gap.
//
// Example:
// [10, 20, 30, 40, 50]
// Delete index 1
// Result: [10, 30, 40, 50]
// ------------------------------------------------------

function deleteAt(arr, index) {

  // Valid deletion indexes: 0 to arr.length - 1
  if (index < 0 || index >= arr.length) {
    throw new RangeError("Index out of range");
  }

  // Shift elements from LEFT to RIGHT
  for (let k = index; k < arr.length - 1; k++) {
    arr[k] = arr[k + 1];
  }

  // Remove the duplicate last slot
  arr.pop();

  return arr;
}


// Example:
const deleteArray = [10, 20, 30, 40, 50];

console.log(deleteAt(deleteArray, 1));
// Output: [10, 30, 40, 50]


// ------------------------------------------------------
// 3. INSERT AT THE END
// push() adds an element at the end.
// Amortized O(1) time complexity.
// ------------------------------------------------------

function insertAtEnd(arr, value) {
  arr.push(value);
  return arr;
}


// Example:
const pushArray = [10, 20, 30];

insertAtEnd(pushArray, 40);

console.log(pushArray);
// Output: [10, 20, 30, 40]


// ------------------------------------------------------
// 4. DELETE AT THE END
// pop() removes the last element.
// O(1) time complexity.
// ------------------------------------------------------

function deleteAtEnd(arr) {
  return arr.pop();
}


// Example:
const popArray = [10, 20, 30];

console.log(deleteAtEnd(popArray));
// Output: 30

console.log(popArray);
// Output: [10, 20]


// ------------------------------------------------------
// 5. UNORDERED DELETION: SWAP WITH LAST
//
// Use when the original order does NOT matter.
//
// Steps:
// 1. Replace the target element with the last element.
// 2. Remove the last element using pop().
//
// Example:
// [5, 6, 7, 8]
// Delete index 1
// Result: [5, 8, 7]
// ------------------------------------------------------

function deleteUnordered(arr, index) {

  if (index < 0 || index >= arr.length) {
    throw new RangeError("Index out of range");
  }

  // Replace target element with last element
  arr[index] = arr[arr.length - 1];

  // Remove the last element
  arr.pop();

  return arr;
}


// Example:
const unorderedArray = [5, 6, 7, 8];

console.log(deleteUnordered(unorderedArray, 1));
// Output: [5, 8, 7]


// ------------------------------------------------------
// 6. BATCH DELETION USING READ/WRITE POINTERS
//
// Remove all occurrences of a given value.
// Preserve the order of remaining elements.
//
// read  = scans every element
// write = tracks the next position for a kept element
//
// Example:
// nums = [3, 2, 2, 3, 4]
// val = 3
// Result: [2, 2, 4]
// ------------------------------------------------------

function removeElement(nums, val) {

  let write = 0;

  // Read every original element
  for (let read = 0; read < nums.length; read++) {

    // Keep only elements that don't match val
    if (nums[read] !== val) {

      // Copy valid element to write position
      nums[write] = nums[read];

      // Move write pointer forward
      write++;
    }
  }

  // Remove unused elements from the end
  nums.length = write;

  // Return the number of remaining elements
  return write;
}


// Example:
const batchArray = [3, 2, 2, 3, 4];

const remainingCount = removeElement(batchArray, 3);

console.log(remainingCount);
// Output: 3

console.log(batchArray);
// Output: [2, 2, 4]


// ------------------------------------------------------
// 7. EDGE CASE EXAMPLES
// ------------------------------------------------------

// Insert into an empty array
const emptyArray = [];

console.log(insertAt(emptyArray, 0, 9));
// Output: [9]


// Delete the only element
const singleElementArray = [100];

console.log(deleteAt(singleElementArray, 0));
// Output: []


// Delete all matching elements
const allMatchingArray = [5, 5, 5];

console.log(removeElement(allMatchingArray, 5));
// Output: 0

console.log(allMatchingArray);
// Output: []


// No matching elements
const noMatchingArray = [1, 2, 3];

console.log(removeElement(noMatchingArray, 5));
// Output: 3

console.log(noMatchingArray);
// Output: [1, 2, 3]


// ------------------------------------------------------
// 8. COMPLEXITY SUMMARY
// ------------------------------------------------------

/*
Operation                         Time Complexity
--------------------------------------------------
Insert at end (push)              O(1) amortized
Delete at end (pop)               O(1)
Insert at index i                 O(n - i)
Delete at index i                 O(n - i)
Unordered deletion                O(1)
Batch deletion (read/write)       O(n)

Auxiliary Space:
Manual insertion                  O(1)
Manual deletion                   O(1)
Unordered deletion                O(1)
Batch deletion                    O(1)

Important:
- Insertion: shift RIGHT to LEFT.
- Ordered deletion: shift LEFT to RIGHT.
- Unordered deletion: swap with last + pop.
- Batch deletion: read/write pointers.
*/
