// day 18: functions:   // anonymous function

// ## Anonymous function: no name of function

let vote = function () {
  return "Hello, this is anonymous function";
};
// console.log(vote()); // no-hoisted

// ## Arrow function:
// without parameter
// Single expression → implicit return (no braces, no return keyword)
const add = (a, b) => a + b;

// Single parameter → parentheses optional
const square = (x) => x * x;

// No parameters → empty parentheses required
const greet = () => console.log("Hello");

// Multi-line body → braces and explicit return required
const sum = (a, b) => {
  const sum = a + b;
  return sum;
};

// normal function(regular function): hoisted
// arrow function: modern es6(), short-hand function, no-hoisted, fat arrow function
// function expression: no hoisted,
// anonymous function:

// Practice session phase 2:

// # Part 1 — Functions Basics (1–20)

// ## Beginner Level

// 1. Create a function named `greet` that prints `"Hello World"`.
function greeting() {
  console.log("Hello world");
}
// 2. Create a function `add(a, b)` that returns the sum.
function added(a, b) {
  return a + b;
}
// console.log(add(4, 5)); // 9
// 3. Write a function to calculate the square of a number.
function squared(side) {
  return side * side;
}
// console.log(square(4))
// 4. Create a function that checks whether a number is even or odd.
function number(num) {
  return num % 2 == 0 ? "Even" : "odd";
}
console.log(number(2));

// console.log(odd(45)); // obb number
// 5. Write a function that converts Celsius to Fahrenheit.

// 6. Create a function with default parameter `"Guest"`.
function welcome(wel = "guest") {
  console.log(wel); // "hello"
}
// welcome("hello");

// 7. Write a function that returns the greater of two numbers.
function nums(a, b) {
  if (a > b) return a;
  else return b;
}
// console.log(nums(5, 8)); // 8

// 8. Create a function to calculate area of rectangle.
function area(l, b) {
  return l * b;
}
// console.log(area(10, 12)); //  120

// 9. Write a function that returns `"Adult"` if age ≥ 18 else `"Minor"`.
function adult(age) {
  return age >= 18 ? "Adult" : "Minor";
}
// console.log(adult(24));

// 10. Create a function to reverse a string.
function reverseString(str) {
  let arr = str.split("");
  arr.reverse().join();
  return arr;
}
// console.log(reverseString("hello")); // ["h", "e", ]

let me = ["h", "e", "l", "l", "o"];
console.log(me.join());

/*


# **JavaScript Day 18 – Homework 📝**

**Topics:** Anonymous Functions, Arrow Functions, Parameters, Return Values, Default Parameters, and Function Expressions.

### **Question 1 – Anonymous Function**

Create an anonymous function and store it in a variable named `message`. It should return the message `"Welcome to JavaScript!"`. Call the function and print the result.

### **Question 2 – Arrow Function**

Create an arrow function named `multiply` that accepts two numbers and returns their multiplication. Test it with two different numbers.

### **Question 3 – Square Using Arrow Function**

Create an arrow function named `cube` that accepts one number and returns its cube. Use an implicit return (without braces and the `return` keyword).

### **Question 4 – Default Parameter**

Create a function named `welcomeUser` with a default parameter `"Guest"`. It should print `"Welcome, Guest"` when called without an argument and display the provided name when an argument is passed.

### **Question 5 – Function Expression vs Arrow Function**

Create two functions to calculate the area of a rectangle:

- Store an anonymous function in a variable named `rectangleArea`.
- Create an arrow function named `calculateArea`.

Both functions should accept `length` and `width` and return the area. Call both functions with the same values and compare their results.

**Instructions:**

- Write the code yourself.
- Test every function with at least two different inputs wherever possible.
- Print the returned results using `console.log()`.

**Teacher's Tip:** Pay attention to the difference between an anonymous function, an arrow function, and an arrow function's implicit return.

*/
