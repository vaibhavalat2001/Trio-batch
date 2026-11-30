// ### day 14


// # 📑JavaScript Beginner Practice Questions (Phase -1 )

// # <u>***Instructions***</u>:

// - Try to solve all questions by yourself first.
// - Do not use ChatGPT or AI tools for the coding part.
// - You can take help only for understanding concepts or explanations, not for getting the code directly.
// - Focus on logic building because that is the most important skill in programming.
// - Even if your code is not perfect, try your best before asking for help.

// The more you practice on your own, the faster your JavaScript skills will improve.

// ## Console & Basics

// 1. Print `"Hello JavaScript"` in the console.
// console.log("Hello JavaScript ");
// // 2. Print your name, age, and city using one `console.log()`.
// console.log("My name is vaibhav my age is 25, i belong to Malkinhi Maharashtra")
// // 3. Print a warning message using `console.warn()`.
// console.warn("Warning: this is warning");
// // 4. Print an error message using `console.error()`.
// console.error("Error: this is error")
// // 5. Use `console.table()` to display an array of 5 numbers.
// console.table("vaibhav");
// ---

// ## Variables

// 1. Create a variable called `studentName` and store your name in it.
let studentName = "vaibhav";
// 2. Create a variable `age` and print it.
let age;
// console.log(age); // undefined
// 3. Create two variables and swap their values.
let a = 10;
let b = 20;
let temp = a;
a = b;
b = temp;
// console.log(a); // 20
// console.log(b); // 10
// 4. Create a constant variable for `PI` and print it.
// const PI;   // We can't declare variable using const
// we can declare and assign value in const variable

// 5. Declare a variable without assigning a value and print it.
let man;
console.log(man); // undefined
// 6. Create a variable `score` and increase it by 10.
let score = 3;
score += 10; // score = 3 + 10; // 13
// console.log(score); // 13
// 7. Create three variables for first name, last name, and full name.
let first_name;
let last_name;
let full_name;
// ---

// ## Data Types

// 1. Create variables of type string, number, boolean, null, and undefined.
let str = "vaibhav";
let num = 25;
let bool = true;
let num1 = null;
let num2;
// console.log(num2); // undefined

// 2. Check the type of different variables using `typeof`.
// console.log(typeof num2);   // undefined
// 3. Store your mobile number in a variable and check its type.
let mobile = 9067579706;
// console.log(typeof mobile); // number
// 4. Create a variable with value `null` and check its type.
let value = null;
// console.log(value); // null
// 5. Create a bigint number and print it.
let bigNumber = 23434354545454545454343454n;
// console.log(bigNumber);
// ---

// ## Type Conversion & Coercion

// 1. Convert the string `"50"` into a number.
let num3 = "50";
// console.log(Number(num3));  // 50
// 2. Convert the number `100` into a string.
let num4 = 100;
// console.log(String(num4));
// 3. Convert `"true"` into a boolean.
let start = "true";
let end = Boolean(start);    
// console.log(end);   // true

// 4. Check the output of:
// - `"5" + 2`  // 52
// - `"5" - 2`  // 3
// - `true + 1` // 2
// 1. Create a variable with value `"123abc"` and convert it into a number.
// 2. Use `parseInt()` on `"500px"`.
let num5 = true;
let num6 = 1
// console.log(num5 + num6);   //2
// ---

// ## Operators

// 1. Add two numbers and print the result.
let add1 = 20;
let add2 = 50;
// console.log(add1 + add2); // 70
// 2. Find the remainder when 25 is divided by 4.
// console.log(25 % 4); // 1
// 3. Find the square of a number using exponent operator.
// console.log(25**2); 625
// 4. Increment a variable using `++`.
let number = 34
// console.log(++number);  // 35
// console.log(number++);  // 35
// 5. Decrement a variable using `-`.
// console.log(--number);   // 35
// console.log(number--);  // 35
// 6. Use `+=` operator to increase a variable by 20.
let inc;
inc += 20;  // inc = inc + 20; undefined + 20 = NaN

let Increment = "23"
Increment += 20;    // increment = "" + 20 = "23" + 20 = 2320
// console.log(Increment);   // 2320
// 7. Compare two numbers using `>`, `<`, `>=`, `<=`.
// console.log(20 > 20);  false
// 8. Check if two values are strictly equal using `===`.
console.log(20 === 20); // true
console.log(20 === "20"); // false
// 9. Compare `"10"` and `10` using both `==` and `===`.
console.log("10" == 10);    // true
console.log("10" === 10);   // false
// 10. Create two boolean variables and test `&&`, `||`, and `!`.
let me = true;
let you = false;

console.log(me && you); // true && false = false
console.log(me || you); // true || false = true
console.log(!me); // false
