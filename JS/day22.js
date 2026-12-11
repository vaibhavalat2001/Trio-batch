// day 22: Topic 10

// ## higher order function
// - Takes another function as an argument, OR
function add(a, b, callback) {
  callback(a, b); //
  return a + b;
}
// console.log(add(10, 20, sub)); // 30

function sub(a, b) {
  console.log(a - b); // undefined - undefined
}

// ## higher order
// - Returns a function.
// function mul() {
//   return function () {
//     console.log("function returned")
//   };
// }
// let fn = mul();
// fn()

// write a function to give function as
// a argument and return function

// ✅✅✅ very good Pragya:
function cat(fn) {
  return function () {
    console.log("return function");
    fn();
  };
}

function dog() {
  console.log("function");
}

// let result = cat(dog);
// result();

// IIFE (immediate invoke function expression)
// a function run as moment

(function () {
  console.log("I am immediately!");
})();

// ###Pure function
// - Given the same input, always returns the same output.

function addition(a, b) {
  return a + b;
}

console.log(addition(10, 20)); // 30  // addition

// ## impure
let totals = 0;

function total(n) {
  return (totals += n);
}

console.log(total(4)); // 9




/*

# **JavaScript Day 22 – Homework 📝**

**Topics:** Higher-Order Functions, Returning Functions, IIFE, Pure Functions, and Impure Functions.

### **Question 1 – Higher-Order Function**

Create a function named `calculate` that accepts two numbers and a callback function.

- Create a separate `multiply` function that multiplies two numbers.
- Pass `multiply` as an argument to `calculate`.
- Display the sum returned by `calculate`.

### **Question 2 – Returning a Function**

Create a function named `outerFunction` that returns another function.

The returned function should print `"Hello! I am an inner function."`

Call the outer function, store its returned function in a variable, and execute it.

### **Question 3 – Passing and Returning Functions**

Create a function named `wrapper` that accepts another function as an argument and returns a new function.

When the returned function is called, it should:

- Print `"Function started"`.
- Execute the function passed as an argument.

### **Question 4 – IIFE**

Write an IIFE (Immediately Invoked Function Expression) that prints the following message without calling the function separately:

`JavaScript is interesting!`

### **Question 5 – Pure and Impure Functions**

Create two functions:

- `pureAddition(a, b)` – accepts two numbers and returns their sum without changing any outside variable.
- `updateTotal(n)` – uses a global variable named `total` and adds the given number to it.

Call both functions multiple times and observe the difference in their behavior.


*/
