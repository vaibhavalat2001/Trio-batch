// day 11
const prompt = require("prompt-sync")();

// let fullName = prompt("Enter you full name:");

// console.log(fullName);

// Project 1: Simple Calculator
// while (true) {
//   let num1 = prompt("Enter a num1: ");
//   let operator = prompt("Enter a operator: ");
//   let num2 = prompt("Enter a num2: ");

//   if (operator === "+") {
//     console.log(Number(num1) + Number(num2));
//   } else if (operator === "-") {
//     console.log(num1 - num2);
//   } else if (operator === "*") {
//     console.log(num1 * num2);
//   } else if (operator === "/") {
//     num2 === 0 ? console.log("can't divide by zero") : console.log(num1 / num2);
//   } else if (operator === "%") {
//     console.log(num1 % num2);
//   }

//   console.log("\n");
// }

// ### Project 2: FizzBuzz (the classic interview question)

// Print numbers 1 to 50. But:

// - For multiples of 3, print "Fizz"
// - For multiples of 5, print "Buzz"
// - For multiples of both, print "FizzBuzz"

for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) {
    console.log(`${i} = Fizz`);
  } else if (i % 5 === 0) {
    console.log(`${i} = Buzz`);
  } else {
    console.log(`${i} = FizzBuzz`);
  }
}

// 1 = fizzBuzz
// 2 = fizzBuzz
// 3 = fizz
// 4 = fizzBuzz
// 5




/*

# **JavaScript Day 11 – Homework 📝**


**Question 1: Personal Information Program**

Create a program that takes the following information from the user using `prompt-sync`:

- Full name
- Age
- City
- Course name

Print the information in this format using a template literal:

```
Hello, Amit!
Your age is 22.
You live in Pune.
You are learning JavaScript.
```


**Question 2: Simple Calculator**

Create a calculator that takes three inputs from the user:

- First number
- Operator (`+`, `-`, `*`, `/`, `%`)
- Second number

Perform the calculation based on the operator using `if-else-if`.

Additional conditions:

1. Convert user input into numbers wherever required.
2. If the user divides by zero, print `"Cannot divide by zero"`.
3. If the operator is invalid, print `"Invalid Operator"`.

Example:

```
Enter first number: 20
Enter operator: +
Enter second number: 10

Result: 30
```



**Question 3: Calculator Using While Loop**

Improve your calculator from Question 2.

- Run the calculator continuously using `while(true)`.
- Ask the user for two numbers and an operator in every iteration.
- Perform the calculation and display the result.
- Continue asking for new calculations.

**Challenge:** Add an option to stop the calculator when the user enters `"exit"` instead of an operator.




**Question 4: FizzBuzz Challenge**

Write a JavaScript program to print numbers from 1 to 100 using a `for` loop.

Apply these conditions:

- Multiples of 3 → Print `"Fizz"`.
- Multiples of 5 → Print `"Buzz"`.
- Multiples of both 3 and 5 → Print `"FizzBuzz"`.
- All other numbers → Print the number itself.

Example:

```
1
2
Fizz
4
Buzz
Fizz
...
FizzBuzz
```



**Question 5: Number Guessing Game**

Create a simple number guessing game.

- Store a secret number in a variable, for example `25`.
- Ask the user to guess the number using `prompt-sync`.
- If the guess is correct, print `"Congratulations! Correct Guess"` and stop the loop.
- If the guess is greater than the secret number, print `"Too High! Try Again"`.
- If the guess is smaller than the secret number, print `"Too Low! Try Again"`.

**Condition:** Use a `while` loop and `if-else` statements.

**Challenge:** Count how many attempts the user takes to guess the correct number.

*/
