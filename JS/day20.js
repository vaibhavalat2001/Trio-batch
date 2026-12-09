// day 20:

function sum(a, b) {
  return a + b;
}
// console.log(sum(10, 40));   // 50
// console.log(sum(10, 30, 50)); // 40 remaining argument ignored
// console.log(sum("hello", 10));  // hello10

// rest parameter
function add(...a) {
  let total = 0; // 4
  for (let num of a) {
    total += num;
  }
  return total;
}
// console.log(add(1, 3, 4));

// A function can have multiple return statements.
function eligibility(age) {
  if (age >= 18) return "Eligible";
  else return "not eligible";
}
// console.log(eligibility(19)); //

//  write a program to check age valid or not
function checkAge(age) {
  if (age < 0) return "invalid age";
  if (age > 0) return "valid age";
  return "this is string";
}
// console.log(checkAge(0));

// Pass functions as arguments to other functions.
function addition(a, b, fn1, fn2) {
  fn1(5, 7, fn2);
  return a + b;
}
console.log(addition(1, 7, mul, sub)); // 8

function mul(a, b, fn2) {
  console.log(a * b); // 35
  console.log(fn2(8, 1)); // 7
}

function sub(a, b) {
  return a - b;
}

/*


# **JavaScript Day 20 – Homework 📝**

**Topics:** Function Parameters, Extra Arguments, Rest Parameters, Multiple Return Statements, and Callback Functions.

### **Question 1 – Extra Arguments**

Create a function named `calculate` that accepts two parameters and returns their sum.

- Call it with two arguments.
- Call it with three arguments.
- Call it with one argument.

Observe what happens in each case.

### **Question 2 – Rest Parameter**

Create a function named `findTotal` that accepts any number of arguments using the rest parameter (`...`).

Use a loop to calculate and return the total of all numbers.

Example: `findTotal(10, 20, 30, 40)` should return `100`.

### **Question 3 – Multiple Return Statements**

Create a function named `checkNumber` that accepts a number.

- Return `"Positive Number"` if the number is greater than 0.
- Return `"Negative Number"` if the number is less than 0.
- Return `"Zero"` if the number is equal to 0.

### **Question 4 – Age Validation**

Create a function named `validateAge` that accepts an age.

- Return `"Invalid Age"` if age is less than 0.
- Return `"Eligible"` if age is 18 or above.
- Return `"Not Eligible"` if age is between 0 and 17.

### **Question 5 – Passing Functions as Arguments**

Create three functions:

- `multiply(a, b)` – returns the multiplication of two numbers.
- `subtract(a, b)` – returns the subtraction of two numbers.
- `calculator(a, b, fn)` – accepts two numbers and another function as arguments, then calls that function and returns its result.

Test the `calculator` function by passing both `multiply` and `subtract` as arguments.


*/
