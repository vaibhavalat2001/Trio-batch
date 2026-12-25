// day 25:
// Part B: Array iteration methods:

import PromptSync from "prompt-sync";

let prompt = PromptSync();
// forEach, map, filter, reduce, find, findIndex, some, every

// ## forEach: forEach does NOT return anything (it returns undefined). It's just for side effects.
let number = [1, 2, 4, 2, 6];

let mul = number.forEach((a) => {
  //   console.log(a * 2);
});

// console.log(mul); // undefined

// ## map: map return new array with length
let map = number.map((a) => a * 2);
// console.log(map);

// ## filter: keep only elements that pass a condition
// filter returns a new array, possibly shorter
let num = number.filter((a) => a % 2 === 0);
// console.log(num);

// ## reduce:
// [1, 3, 4, 2, 5];
let sum = number.reduce((acc, b) => {
  return acc + b;
}, 0); // 1 + 1 = 1 + 3 = 4 + 4 = 8 + 2 = 10 + 5 = 15
// console.log(sum); // 15

// **Step-by-step trace:**

// - Start: acc = 0
// - Step 1: acc = 0 + 1 = 1
// - Step 2: acc = 1 + 2 = 3
// - Step 3: acc = 3 + 3 = 6
// - Step 4: acc = 6 + 4 = 10

// ## find — return the first matching element
let me = number.find((a, b) => {
  return a === 2;
});
// console.log(me)

// ### findIndex: return index of first match
// let number = [1, 2, 4, 2, 6]
let val = number.findIndex((a) => a === 2);
// console.log(val);   // 1

// ## some: at least 1 match then return true
// console.log(number.some(a => a > 2))    // true
// console.log(number.some(a => a > 8))    // false

// ## every: all match then return true
// console.log(number.every(a => a > -1)); // true
// console.log(number.every(a => a > 2));  // false

let str = ["aana", "idali", "dosa", "wada", "sambhar"];
let userInput = prompt("Enter food name: ");
let filter = str.filter((str) => str === userInput.toLocaleLowerCase());
console.log(filter)



/*

# **JavaScript Day 25 – Homework 📝**

**Topics:** Array iteration methods — `forEach()`, `map()`, `filter()`, `reduce()`, `find()`, `findIndex()`, `some()`, and `every()`.

### **Question 1 – forEach() and map()**

Create an array: `let numbers = [2, 5, 8, 10, 12];`

- Use `forEach()` to print the square of each number.
- Use `map()` to create a new array containing the squares.
- Print the value returned by `forEach()` and the array returned by `map()`.





### **Question 2 – filter() and reduce()**

Create an array: `let numbers = [3, 8, 12, 5, 20, 7];`

- Use `filter()` to create an array containing only even numbers.
- Use `reduce()` to calculate the sum of all numbers in the original array.
- Start the accumulator at `0` and write down how it changes at each step.

### **Question 3 – find() and findIndex()**

Create an array: `let marks = [45, 72, 38, 85, 72];`

- Use `find()` to get the first mark greater than or equal to `70`.
- Use `findIndex()` to get the index of that mark.
- Try both methods again to find a mark greater than `100`. Print what each method returns.

### **Question 4 – some() and every()**

Create an array: `let ages = [18, 21, 16, 25];`

- Use `some()` to check whether at least one person is 18 or older.
- Use `every()` to check whether everyone is 18 or older.
- Print both results. Then change the array so both checks return `true`.

### **Question 5 – Food Search**

Create an array: `let foods = ["poha", "idli", "dosa", "wada", "sambar"];`

Ask the user to enter a food name. Use `toLocaleLowerCase()` on the input and `filter()` to find an exact match. Print the resulting array. Test it with `"DOSA"` and with a food that isn't in the array.


*/