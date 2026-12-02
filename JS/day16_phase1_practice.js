// day 16
// ---

// ## Truthy & Falsy

// 1. Check whether an empty string is truthy or falsy.
let str = ""; // empty string falsy
// console.log(str); // false
// 2. Check whether `0` is truthy or falsy.
let num = "hello"; // truthy
// console.log(num); // true
// 3. Check whether `[]` is truthy or falsy.

// console.log([]); // truthy
// console.log({}); // truthy

// 4. Create a variable and print `"Valid"` if it has a value otherwise print `"Invalid"`.
// let print = "hello";
// if (print != "") {
//   console.log("valid");
// } else {
//   console.log("invalid");
// }
// ---

// ## Ternary Operator

// 1. Check whether a number is even or odd using ternary operator.
// let a = 10 ? console.log("even") : console.log("odd");
// 2. Check whether age is above 18 using ternary operator.
// let age = 17;
// age >= 18 ? console.log("Adult") : console.log("not adult") // not adult
// 3. Find the greater number between two values using ternary operator.
// 10 > 20 ? console.log("Greater") : console.log("Less"); // less
// ---

// ## Mixed Practice Questions

// 1. Create a mini biodata program using variables and template literals.
import PromptSync from "prompt-sync";
let prompt = PromptSync();
// let name = prompt("Enter you name: ");
// let age = prompt("Enter you age: ");
// let email = prompt("Enter you email id: ");
// let course = prompt("Enter you course: ");

// console.log(
//   `You name is ${name}. You age is ${age} and you email id ${email}. You are doing ${course}. `,
// );

// 2. Calculate the area of a rectangle.
// let length = prompt("Enter length: ");
// let breadth = prompt("Enter breadth: ");
// console.log(`Are of rectangle: ${length * breadth}`);
// 3. Calculate the simple interest.
// 4. Convert temperature from Celsius to Fahrenheit.
// 5. Convert kilometers into meters.
// 6. Calculate total marks and percentage of 5 subjects.
// let python = Number(prompt("Enter marks of Python: "));
// let java = Number(prompt("Enter marks of java: "));
// let aiml = Number(prompt("Enter marks of aiml: "));
// let genai = Number(prompt("Enter marks of genai: "));
// let ts = Number(prompt("Enter marks of ts: "));
// console.log(
//   `Total percentage: ${((python + java + aiml + genai + ts) * 100) / 500}`,
// );
// 7. Calculate electricity bill based on units consumed.
// let unitPrice = 5.12;
// let consumed = Number(prompt("Enter your unit consumed: "));
// console.log(`You electricity bill: ₹${consumed * unitPrice}`);
// 8. Create a username generator using first name and birth year.
// let name = prompt("Enter you name: ");
// let birthDate = prompt("Enter you birth date: ");
// 9. Check whether a string starts with a specific letter.
// 10. Count the total characters in a sentence excluding spaces.

// ---

// ## Logical Thinking Questions

// 1. Take two numbers and print which one is greater.
// 2. Check whether a number lies between 10 and 50.
// 3. Check whether a password length is greater than 8.
// 4. Check if a person can drive:
// - age > 18
// - has license = true
// 1. Check whether a number is divisible by 2, 3, or both.
// 2. Print `"Good Morning"`, `"Good Afternoon"`, or `"Good Evening"` based on time.
// 3. Find whether a number is a multiple of 10.
// 4. Create a simple discount calculator.
// 5. Check whether a product is in stock.
// 6. Calculate final bill after GST.

// ---

// ## Challenge Questions for Beginners

// 1. Generate a random OTP of 4 digits.
// 2. Reverse a 3-letter string manually.
// 3. Find the last character of a string.
// 4. Convert a full name into uppercase initials.
// 5. Check whether two strings are equal ignoring case sensitivity.
// 6. Create a simple login validation system.
// 7. Find whether a number is a 2-digit or 3-digit number.
// 8. Create a mini ATM balance checker.
// 9. Simulate a traffic light system using `switch`.
// 10. Build a small marksheet generator using variables and conditionals.
