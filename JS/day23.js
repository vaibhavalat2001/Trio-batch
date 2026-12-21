// day 23: recursion

// recursion function
// a function call itself

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// console.log(factorial(5));  // 120

// ### Part B:  Array:
const fruit = ["banana", "graph", "cherry"];

// console.log(fruit[1]);  // graph
// console.log(fruit[-2]); // undefined
// console.log(fruit[fruit.length - 1]); // fruit[2] = cherry
// console.log(fruit.at(-1));  // cherry

// ### Array Methods

let arr = [1, 3, 4, 8];
// console.log(arr.push(4)); // 5   // add to end and return length
// console.log(arr); // [1, 3, 4, 8, 4]
// console.log(arr.pop()) // 4 // remove from end and return remove element
// console.log(arr);   // [1, 3, 4]

// unshift: add element to the start and return length
// shift: remove element to the start and return removed element
// console.log(arr.unshift(9)); // 5
// console.log(arr);   // [9, 1, 3, 4, 8]
// console.log(arr.shift());   // 1
// console.log(arr); // [3, 4, 8]

// ### splice: add / remove element splice(start, count, ...items)
let num = [1, 3, 6, 4, 9];
// console.log(num.splice(1, 3, 7, 2));
// console.log(num);   // [1, 7, 2, 9 ]

// ### reverse
// console.log(num.reverse()); //  [ 9, 4, 6, 3, 1 ]

// ### sort
// console.log(num.sort()); // [ 1, 3, 4, 6, 9 ]
// console.log(num.sort().reverse()); // [ 9, 6, 4, 3, 1 ]

// hw
let number = [100, 23, 139, 232, 34];
console.log(number.sort());   // [19, 23, 34, 100, 232]

// [100, 23, 139, 232, 34] == [ 100, 139, 23, 232, 34 ]





/*
# **JavaScript Day 23 – Homework 📝**

**Topics:** Recursion, Arrays, Array Indexing, and Array Methods (`push`, `pop`, `shift`, `unshift`, `splice`, `reverse`, `sort`, `at`).

### **Question 1 – Recursion**

Create a recursive function named `sumNumbers` that accepts a number `n` and returns the sum of all numbers from `1` to `n`.

Example: `sumNumbers(5)` should return `15`.

### **Question 2 – Array Indexing**

Create an array containing five different fruit names.

- Print the first element.
- Print the third element.
- Print the last element using `length`.
- Print the last element using `at()`.
- Try accessing an index that does not exist.

### **Question 3 – Adding and Removing Array Elements**

Create an array containing five numbers.

- Add one number at the end using `push()`.
- Remove the last number using `pop()`.
- Add one number at the beginning using `unshift()`.
- Remove the first number using `shift()`.

Print the array after each operation.

### **Question 4 – Splice and Reverse**

Create an array:

`let numbers = [10, 20, 30, 40, 50, 60];`

- Remove two elements starting from index `1` using `splice()`.
- Add `100` and `200` at index `2` using `splice()`.
- Reverse the final array using `reverse()`.
- Print the array after every operation.

### **Question 5 – Sorting an Array**

Create an array:

`let marks = [100, 23, 139, 232, 34];`

- Sort the array using `sort()`.
- Print the sorted array.
- Reverse the sorted array using `reverse()`.
- Print the final array.

Observe how JavaScript's default `sort()` arranges numbers as strings rather than numerically.

*/