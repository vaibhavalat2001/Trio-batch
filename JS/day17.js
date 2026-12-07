// day 17: functions: normal, arrow, function expression

// let length1 = 5, breadth1 = 3;
// let area1 = length1 * breadth1;
// console.log(area1); // 15

// let length2 = 10, breadth2 = 4;
// let area2 = length2 * breadth2;
// console.log(area2); // 40

// let length3 = 7, breadth3 = 2;
// let area3 = length3 * breadth3;
// console.log(area3); // 14

// 1 ### normal function:  we can call the function before declaration.
// console.log(rectangle(3, 5));   // 15

function rectangle(length, breadth) {
  let area = length * breadth;
  //   console.log(`Area of rectangle: ${area}`);
  return area;
}
console.log(rectangle(6, 7));   // 42

// console.log(rectangle(1, 9));   // 9

// 2. ### function expression

console.log(area(5));    // we can't access area before the initilazation
let area = function areaSquare(side) {
  let area = side * side;
  return area;
};

console.log(age); 
let age = 20; 

// 4. ### arrow function (fat arrow function);
// let age1 = () => {} // syntax of fat arrow function

let square = (value) => {
  return value * value;
};
// console.log(square(9)); // 81

// default return
let bill = unit => unit * 5.12;
console.log(bill(5)); 25.60

let sum = (a, b) => {
  let add = a + b; // 8
  let mul = add * 5; // 40
  return mul;
};
// console.log(sum(3, 5)); // 40

/*

# **JavaScript Day 17 – Homework 📝**

Topics: Normal functions, function expressions, arrow functions, parameters, arguments, return statements, and function hoisting.

Here are exactly 5 homework questions based on the functions taught in Day 17.



**Question 1: Area of a Circle Using Normal Function**

Create a normal function named `circleArea()`.

Requirements:

- Accept the radius as a parameter.
- Calculate the area of the circle.
- Return the calculated result.
- Call the function with different radius values.
- Print the returned results.

Formula:

\\[ Area = 3.14 \times radius \times radius \\]

Example: `circleArea(5)` should return `78.5`.



**Question 2: Function Expression – Calculate Simple Interest**

Create a function expression named `simpleInterest`.

Requirements:

- Accept three parameters: `principal`, `rate`, and `time`.
- Calculate simple interest.
- Return the result.
- Call the function with different values.

Formula:

\\[ SI = \frac{P \times R \times T}{100} \\]

Example: Principal = 10000, Rate = 5, Time = 2.

Expected result: `1000`.



**Question 3: Arrow Function – Electricity Bill**

Create an arrow function named `electricityBill()`.

Requirements:

- Accept consumed electricity units as a parameter.
- Calculate the electricity bill.
- Use the unit price of ₹5.12.
- Return the total bill.
- Call the function with different unit values.

Example:

```
electricityBill(100); // 512
electricityBill(250); // 1280
```

**Condition:** Write the arrow function using a single-line return.



**Question 4: Square and Cube Using Functions**

Create two functions:

1. `square()` using a normal function.
2. `cube()` using an arrow function.

Requirements:

- Both functions should accept one parameter.
- Calculate and return the square and cube respectively.
- Call both functions with different numbers.
- Print the results.

Example:

```
Square of 5: 25
Cube of 5: 125
```



**Question 5: Function Hoisting Challenge**

Study the following code and predict what happens.

```
console.log(add(10, 20));

function add(a, b) {
  return a + b;
}

console.log(multiply(5, 4));

let multiply = function(a, b) {
  return a * b;
};

console.log(subtract(20, 10));

let subtract = (a, b) => {
  return a - b;
};
```

Tasks:

1. Identify which function can be called before its declaration.
2. Identify which functions cannot be called before initialization.
3. Explain the difference between a normal function, function expression, and arrow function.
4. Correct the code so that all three functions execute successfully.


*/
