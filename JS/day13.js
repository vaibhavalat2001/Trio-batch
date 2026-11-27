// day 13

const prompt = require("prompt-sync")();

// project 4:
// write a program to take input into celsius and convert that into fahrenheit

// const temp = Number(prompt("Enter a temperature: ")); // 32
// const unit = prompt("Enter c or f unit: ").toUpperCase(); // f

// if (unit === "C") {
//   let c = (((temp - 32) * 5) / 9).toFixed(5);
//   console.log(`${temp} fahrenheit == ${c} celsius`);
// } else if (unit === "F") {
//   let f = temp * 1.8 + 32; // 32 * 1.8 + 32 = 89.4
//   console.log(`${temp} celsius  == ${f} fahrenheit`);
// }

// project 5:
// write a program to count vowel from string

// const str = prompt("Enter a string: ").toLowerCase(); // hello

// const vowel = "aeiou";

// let count = 0;

// for (let char of str) {
//   if (vowel.includes(char)) count++;
// }
// console.log(count);

var me = "vaibhav";
function main() {
  var age = 30; // function scope
  console.log(me);  // vaibhav
}
main();
// console.log(age);



/*
# **JavaScript Day 13 – Homework 📝**

Topics: Temperature conversion, prompt-sync, string methods, toLowerCase(), for...of loop, includes(), vowel counting, functions, and function scope.

Here are exactly 5 homework questions based on the concepts taught in Day 13.



**Question 1: Temperature Converter**

Write a JavaScript program to convert temperature between Celsius and Fahrenheit.

Requirements:

- Take temperature as input from the user.
- Ask the user to enter `C` or `F`.
- If the user enters `C`, convert Fahrenheit into Celsius.
- If the user enters `F`, convert Celsius into Fahrenheit.
- Display the converted temperature using `console.log()`.

Formulas:

\\[ C = \frac{(F-32)\times5}{9} \\]

\\[ F = (C\times1.8)+32 \\]



**Question 2: Count Vowels in a String**

Write a JavaScript program to count the total number of vowels in a string entered by the user.

Requirements:

- Take a string using `prompt-sync`.
- Convert the string into lowercase.
- Use a `for...of` loop to access each character.
- Use `includes()` to check whether the character is a vowel.
- Print the total number of vowels.

Example:

```
Enter a string: JavaScript
Total vowels: 3
```



**Question 3: Count Vowels and Consonants**

Improve the vowel-counting program.

Take a string from the user and calculate:

1. Total vowels (`a, e, i, o, u`).
2. Total consonants.
3. Print both counts separately.

Example:

```
Enter a string: Hello World

Total vowels: 3
Total consonants: 7
```

**Hint:** Use `toLowerCase()`, `for...of`, and `includes()`. Ignore spaces.



**Question 4: Function and Function Scope**

Write a JavaScript program to understand function scope.

Requirements:

- Declare a global variable named `name` and assign your name.
- Create a function named `studentDetails()`.
- Inside the function, declare a variable named `age`.
- Print both `name` and `age` inside the function.
- Call the function.
- Try accessing `age` outside the function.

**Task:** Observe the output and explain why the global variable can be accessed inside the function but the local variable cannot be accessed outside it.



**Question 5: String Analysis Challenge**

Create a JavaScript program that takes a sentence from the user.

Perform the following tasks:

1. Convert the sentence into lowercase.
2. Count the total vowels.
3. Count the total consonants.
4. Check whether the sentence contains the word `"javascript"` using `includes()`.
5. Display all results separately.

Example:

```
Enter a sentence: I Love JavaScript

Total vowels: 6
Total consonants: 8
Contains JavaScript: true
```

**Condition:** Use only the string methods and loops taught in class.


*/