// ### day 15

// ## Strings

// 1. Create a string and print its length.
let str = "Hello, World"; // 5
// 2. Convert a string into uppercase.
// console.log(str.toUpperCase()); // HELLO
// 3. Convert a string into lowercase.
// console.log(str.toLowerCase());   // hello
// 4. Check if a string includes the word `"JavaScript"`.
// console.log(str.includes("JavaScript"));  // false
// 5. Extract the word `"World"` from `"Hello World"`.
// console.log(str.split(" ")[1]); // World
// 6. Replace `"apple"` with `"mango"` in a sentence.
let fruit = "apple, banana, cherry, grapes";
// console.log(fruit.replace("apple", "mango")); // "mango, banana, cherry, grapes";
// 7. Split `"HTML,CSS,JS"` into an array.
let frontend = "HTML, CSS, JS";
// console.log(frontend.split(",")[1].trim());    // [ 'HTML', ' CSS', ' JS' ]
// 8. Remove extra spaces from a string.
// console.log(frontend.trim()); // remove space from start and end
// 9. Repeat the word `"Hi"` 5 times.
let hello = "Hi ";
// console.log(hello.repeat(5)); // HiHiHiHiHi
// 10. Print the first character of a string.
// console.log(hello[0]);  // H
// console.log(hello.charAt(0));// H
// console.log(hello.indexOf("i"));  // 1
// 11. Use template literals to print:`"My name is Aman and I am 20 years old"`
let name = "Vaibhav";
let age = 25;
// console.log(`My name is ${name} and I am ${age} year old.`);

// ---

// ## Numbers & Math

// 1. Round `4.7` using `Math.round()`.
// console.log(Math.round(4.7)); // 5
// 2. Find the square root of 81.
// console.log(Math.sqrt(81))   //     9
// 3. Find the maximum number from `10, 20, 5, 99`.
// console.log(Math.max(10, 20, 5, 99))    // 99
// 4. Generate a random number between 1 and 10.
// console.log(Math.floor(Math.random() * 10 + 1));    // 0, 0.99
// 5. Convert `"99.99"` into an integer.
// console.log(Math.floor(99.99)); // 99
// 6. Check whether `25` is an integer or not.
// console.log(Number.isInteger("25"));    // false
// 7. Use `toFixed(2)` on `3.141592`.
// console.log(Math.PI.toFixed(2));    // 3.14
// ---

// ## Conditionals

// 1. Check whether a number is positive or negative.
let num = 10;
// if (num >= 0) {
//     console.log("number is position")
// }
// else {
//     console.log("number is negative")
// }

// 2. Check whether a number is even or odd.
// if (num % 2 === 0) {
//   console.log("It is a even number");
// } else console.log("It is a even number");
// 3. Check whether a person is eligible to vote.
// 4. Find the largest among two numbers.
// 5. Find the largest among three numbers.
// 6. Check whether a year is a leap year.
// let year = 2004;
// if (year % 400 === 0 || year % 4 === 0 && year % 100 !== 0) {
//   console.log(`${year} is a leap year`);
// } else {
//   console.log(`${year} is not a leap year`);
// }
// 7. Check whether a number is divisible by both 3 and 5.
// if (num % 3 === 0) {
//   console.log("It's divisible by 3");
// } else if (num % 5 === 0) {
//   console.log("It's divisible by 5");
// } else {
//   console.log("It's not divisible by 3 & 5");
// }
// 8. Create a simple grading system:
// - 90+ → A
// - 75+ → B
// - 50+ → C
// - below 50 → Fail

// 1. Check whether a character is a vowel or consonant.
// 2. Create a calculator using `switch` statement.
// 3. Print the day name based on a number (1–7).
let day = new Date().toLocaleTimeString();
let date = new Date().toLocaleDateString();
console.log(day);
console.log(date);

// 4. Check whether a username is `"admin"` and password is `"1234"`.
