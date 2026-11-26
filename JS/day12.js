// day 12

const prompt = require("prompt-sync")();

// project 3:
// Write  a program to guess number between 1 to 10.
// Math.random();  0, 0.99


const secret = Math.floor(Math.random() * 10 + 1); // 0, 9.99 = 1, 10.99 =  1, 10
let guess;
let attempt = 0;

do {
  guess = Number(prompt("Enter a number: "));
  attempt++;
  if (guess > secret) console.log("Number is high");
  else if (guess < secret) console.log("Number is lower:");
  console.log("\n");
} while (guess !== secret);

console.log(`You guessed number ${guess}. You win at ${attempt} attempt.`);






/*
# **JavaScript Day 12 – Homework 📝**

Topics: `Math.random()`, `Math.floor()`, `prompt-sync`, user input, number conversion, do-while loop, if-else conditions, and attempt counting.

Here are exactly 5 homework questions based on the Number Guessing Game you taught in Day 12.



**Question 1: Random Number Generator**

Write a JavaScript program to generate random numbers.

1. Generate a random integer between 1 and 10.
2. Generate a random integer between 1 and 50.
3. Generate a random integer between 100 and 200.
4. Print each generated number using `console.log()`.

**Condition:** Use `Math.random()` and `Math.floor()`.



**Question 2: Number Guessing Game (Easy)**

Create a number guessing game.

- Store a secret number as `7`.
- Ask the user to guess the number using `prompt-sync`.
- If the guess is correct, print `"Correct Guess! You Win"`.
- If the guess is incorrect, print `"Wrong Guess! Try Again"`.

**Condition:** Use a `do-while` loop and `if-else` statements.




**Question 3: Guess the Number with Hints**

Create a guessing game where the computer generates a random number between 1 and 20.

Ask the user to guess the secret number.

Apply these conditions:

- If the guess is greater than the secret number, print `"Too High!"`.
- If the guess is smaller than the secret number, print `"Too Low!"`.
- If the guess is correct, print `"Congratulations! You Won!"`.

**Condition:** Continue asking until the user guesses the correct number.




**Question 4: Count Guessing Attempts**

Improve the guessing game from Question 3.

1. Generate a random number between 1 and 50.
2. Ask the user to guess the number.
3. Count every guessing attempt.
4. Display whether the guess is too high or too low.
5. When the user guesses correctly, display the total number of attempts.

Example:

```
Enter a number: 20
Number is too high!

Enter a number: 10
Number is too low!

Enter a number: 15
You Win!
Total Attempts: 3
```




**Question 5: Limited Attempts Guessing Game**

Create a number guessing game with only 5 attempts.

Requirements:

- Generate a random number between 1 and 10.
- Give the user a maximum of 5 attempts.
- Print `"Too High!"` or `"Too Low!"` after every incorrect guess.
- If the user guesses correctly, print `"Congratulations! You Won!"`.
- If all 5 attempts are completed without guessing correctly, print `"Game Over! You Lost!"`.
- Display the secret number when the user loses.

**Challenge:** Display how many attempts are remaining after every incorrect guess.

**Instructions for your friend**

- Solve all 5 questions in VS Code.
- Use `prompt-sync` for user input.
- Use `Math.random()` and `Math.floor()` where required.
- Use the specified loops and conditions.
- Test your games with different inputs.

**Teacher's tip:** Question 5 is the most challenging. It tests whether your friend understands random number generation, user input, loops, conditions, and attempt counting together.


*/