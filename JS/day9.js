// day 9:
// let prompt = require("prompt-sync")();
// LOOP:

// ### while loop: entry controller loop
// print number from 11 to 20

let i = 11;
while (i < 21) {
  //   console.log(i);
  i++;
}

// Check whether a number is a palindrome.
// 121, 131
let num = 1221;
let original = num;
let reverse = 0;

while (num > 0) {
  let digit = num % 10;
  reverse = reverse * 10 + digit;
  num = (num / 10).toFixed(0);
}
// reverse === original? console.log("palindrome") : console.log("not palindrome")

// ## do while
let num1 = 1;
do {
  // console.log(num1);
  num1++;
} while (num1 <= 10);

// ### for loop
for (let i = 1; i <= 10; i++) {
  // console.log(i);
}





/*


# JavaScript Day 9 – Homework 📝

Topics: while loop, do-while loop, for loop, increment, decrement, and palindrome number logic.

Here are exactly 5 homework questions based on the loops taught in Day 9.

Question 1: Print Numbers Using While Loop

Write a JavaScript program using a `while` loop to:

1. Print numbers from 1 to 20.
2. Print all even numbers between 1 and 20.
3. Print all odd numbers between 1 and 20.
4. Print numbers from 20 to 1 in reverse order.

Condition: Use only a `while` loop.

Question 2: Palindrome Number

Write a JavaScript program to check whether a given number is a palindrome or not using a `while` loop.

Examples:

- `121` → Palindrome
- `1331` → Palindrome
- `123` → Not Palindrome
- `12321` → Palindrome

Hint: Reverse the number and compare it with the original number.

Question 3: Sum of Digits

Write a JavaScript program using a `while` loop to calculate the sum of all digits of a given number.

Examples:

- `1234` → `10` (1 + 2 + 3 + 4)
- `567` → `18` (5 + 6 + 7)
- `908` → `17` (9 + 0 + 8)

Hint: Use `%` to extract the last digit and remove it from the original number.

Question 4: Do-While Loop

Write a JavaScript program using a `do-while` loop to:

1. Print numbers from 1 to 15.
2. Print numbers from 15 to 1 in reverse order.
3. Print the multiplication table of 5 (5 × 1 to 5 × 10).

Condition: Use a `do-while` loop for all three tasks.

Question 5: For Loop Challenge

Write a JavaScript program using a `for` loop to:

1. Print the multiplication table of any number.
2. Calculate the sum of numbers from 1 to 100.
3. Print all numbers between 1 and 50 that are divisible by 5.

Challenge: Print the multiplication table in reverse order, from 10 down to 1.

Instructions for your friend

- Solve all 5 questions in VS Code.
- Use the specified loop for each question.
- Don't copy code from the internet.
- Test your programs with different numbers.

Teacher's tip: Give extra attention to Question 2 and Question 3. Understanding how `% 10` extracts the last digit and how integer division removes the last digit is very important for solving number-based programming problems.


*/
