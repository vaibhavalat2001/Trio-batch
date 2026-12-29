// day 27: // Solve Practice question of Phase 2:

// # Questions (Phase -2 ) Sheet  - 1

// ---

// # Part 1 — Functions Basics (1–20)

// ## Beginner Level

// 1. Create a function named `greet` that prints `"Hello World"`.
// 2. Create a function `add(a, b)` that returns the sum.
// 3. Write a function to calculate the square of a number.
// 4. Create a function that checks whether a number is even or odd.
// 5. Write a function that converts Celsius to Fahrenheit.
// 6. Create a function with default parameter `"Guest"`.
// 7. Write a function that returns the greater of two numbers.
// 8. Create a function to calculate area of rectangle.
// 9. Write a function that returns `"Adult"` if age ≥ 18 else `"Minor"`.
// 10. Create a function to reverse a string.

// ---

// ## Intermediate Level

// 1. Write a function expression for multiplication.
let res = function result(a, b) {
  return a * b;
};
// 2. Convert a normal function into an arrow function.
const num = (c, d) => {
  return c * d;
};
// 3. Create a function that accepts unlimited numbers and returns their sum using rest operator.

// 4. Write a function that counts vowels in a string.
// 5. Create a function that checks if a string is palindrome.
// 6. Write a callback function example using `setTimeout`.
// 7. Create a higher-order function that executes another function twice.
// 8. Write a function that returns another function.
// 9. Create a pure function for subtraction.
// 10. Create an impure function using global variable modification.

// ---

// # Part 2 — Advanced Functions (21–35)

// 1. Write a recursive function for factorial.
// 2. Write recursive Fibonacci function.

// 3. Create a function that finds power using recursion.
// 4. Create an IIFE that prints `"Executed"`.
// 5. Write a function that memoizes factorial calculation.
// 6. Create a closure counter function.
// 7. Write a function currying example for addition.
// 8. Create debounce function logic.
// 9. Create throttle function logic.
// 10. Write a function that executes only once.
// 11. Create custom implementation of `map`.
// 12. Create custom implementation of `filter`.
// 13. Create custom implementation of `reduce`.
// 14. Create custom `forEach`.
// 15. Explain output:

// ```jsx
// function test() {
//     return;
//     console.log("Hello");
// }
// console.log(test());
// ```

// ---

// # Part 3 — Arrays Basics (36–55)

// ## Beginner

// 1. Create an array of 5 fruits.
// 2. Print first and last element of array.
let fruit = ["grapes", "orange", "banana", "apple"];
// console.log(fruit[0], fruit[fruit.length - 1])
fruit[0];
fruit[fruit.length - 1];
// 3. Find length of array.
// 4. Add element at end using `push`.
// 5. Remove last element using `pop`.
// 6. Add element at beginning using `unshift`.
// 7. Remove first element using `shift`.
// 8. Reverse an array.
// 9. Sort numbers ascending.
let number = [1, 32, 44, 3, 111, 123];
let val = number.sort((a, b) => a - b).reverse();
// console.log(val);
// 10. Sort numbers descending.
let dec = number.sort((a, b) => b - a).reverse();

// ---

// ## Intermediate

// 1. Use `splice` to remove elements.
// 2. Use `splice` to insert elements.
// 3. Use `slice` to copy array.
// 4. Find index of an element.
// 5. Check if array contains a value.
// 6. Join array elements with .
// 7. Merge two arrays using spread operator.
// 8. Copy array using spread operator.
// 9. Find maximum value using `Math.max`.
// 10. Swap two variables using destructuring.

// # Part 4 — Array Iteration Methods (56–75)

// 1. Use `forEach` to print all numbers doubled.
// 2. Use `map` to square all numbers.
// 3. Use `filter` to get even numbers.
// 4. Use `reduce` to calculate sum.
// 5. Use `reduce` to find maximum number.
// 6. Use `find` to get first even number.
// 7. Use `findIndex` to locate number > 50.
// 8. Use `some` to check if any number is negative.
// let value = [1, 2, 1, 1];
// 9. Use `every` to check if all numbers are positive.
// 10. Create array of names and convert all to uppercase.
// 11. Filter all students with marks > 80.
// 12. Calculate average using reduce.
// 13. Count occurrences of numbers in array.
// 14. Flatten nested arrays using `flat`.
// let arr = [1, 2, 2, [2, 3, 4 ]];
// console.log(arr.flat())

// 15. Remove duplicates using `Set`.
let arr = [1, 2, 2, 3, 4];
let duplicate = [...new Set(arr)];
console.log(duplicate);
// 16. Sort array of objects by age.
let obj = [
  {
    age: [22, 24, 23, 23]
  },
];
// 17. Find total price of shopping cart.
// 18. Group users by age.
// 19. Chain `filter` and `map`.
// 20. Explain difference between `map` and `forEach`.
