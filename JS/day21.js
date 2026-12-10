// 21: function, setTimeout, setInterval

// ### pass function as a argument to other function
function nums(a, b, fn) {
  fn(a, b);
  return a + b;
}

function mul(a, b) {
  console.log(a * b);
}
// console.log(nums(4, 3, mul));

// ### Return functions from other functions.

function greeting(greet) {
  return function (name) {
    console.log(`Hello, ${name}`);
  };
}

const fn = greeting("hello");
// fn("Vinayak");

// @@@ 9. Callback functions

function processUser(name, callback) {
  console.log(`processUser: ${name}`); // processUser: viru
  callback(name);
}

// processUser("viru", welcome);

function welcome(name) {
  console.log(`Welcome ${name}`); // Welcome
}

// ### setTimeout and setInterval
// setTimeout(function() {
//     console.log("This function executed after 3000 mili second")
// }, 700)

// setInterval(function () {
//   console.log("hello");
// }, 3000);






/*

# **JavaScript Day 21 – Homework 📝**

**Topics:** Passing Functions as Arguments, Returning Functions, Callback Functions, `setTimeout()`, and `setInterval()`.

### **Question 1 – Passing a Function as an Argument**

Create a function named `calculate` that accepts two numbers and another function as arguments.

Create a separate `multiply` function that multiplies two numbers. Pass `multiply` to `calculate` and display the result.

### **Question 2 – Returning a Function**

Create a function named `greeting` that returns another function.

The returned function should accept a person's name and print:

`Hello, [name]!`

Call the outer function, store the returned function in a variable, and then call it with a name.

### **Question 3 – Callback Function**

Create a function named `processStudent` that accepts a student's name and a callback function.

- Print `"Processing student: [name]"` inside `processStudent`.
- Create another function named `welcomeStudent` that accepts a name and prints `"Welcome [name]"`.
- Pass `welcomeStudent` as a callback.

### **Question 4 – setTimeout()**

Write a program using `setTimeout()` that prints `"Welcome to JavaScript!"` after 3 seconds.

### **Question 5 – setInterval()**

Write a program using `setInterval()` that prints `"Hello World"` repeatedly after every 2 seconds.

*/
