// 12: conditions

// ### 1. if

let greeting = true;
if (greeting) {
  //   console.log("Welcome all");
}

// ### 2. if else
let mark = 34;
if (mark >= 35) {
  //   console.log("passed");
} else {
  //   console.log("failed");
}

// ### 3. if else if else
if (mark >= 35) {
  //   console.log("passed");
} else if (mark >= 75) {
  //   console.log("Excellent");
} else {
  //   console.log("failed");
}

// ### 4. nested if else
// write a program to check age and gender.
let age = 18;
let gender = "hello";

if (age >= 18) {
  if (gender === "male") {
    // console.log("Male age is greater than 18");
  } else {
    // console.log("Female age is greater than 18");
  }
} else if (gender === "male") {
  //   console.log("Male age is less than 18");
  // } else {
  // //   console.log("Female age is less than 18");
}

// ### 5. switch

// let marks = 100;
// switch (true) {
//   case marks >= 75:
//     console.log("Grade A");
//     break;
//   case marks >= 50:
//     console.log("Grade B");
//     break;
//   case marks >= 35:
//     console.log("Grade C");
//     break;
//   default:
//     console.log("failed");
// }


// for (let i = 1; i <= 5; i++) {
//   if (i === 3) {
//     continue;
//   }
//   console.log(i);
// }





/*

# JavaScript Day 8 – Homework 📝

Topics: if, if-else, if-else-if, nested if-else, switch statements, break, and continue.

Here are exactly 5 homework questions based on the conditions and control-flow concepts taught in your class.

Question 1: Check Positive, Negative or Zero

Create a variable named `number` and assign any number to it.

Using `if`, `else if`, and `else`, check:

- If the number is greater than 0, print `"Positive Number"`.
- If the number is less than 0, print `"Negative Number"`.
- If the number is equal to 0, print `"Zero"`.

Question 2: Student Marks and Result

Create a variable named `marks` and assign a value between 0 and 100.

Using `if-else-if`, check the student's grade:

- Marks 75 or above → `"Grade A"`
- Marks 60 or above → `"Grade B"`
- Marks 45 or above → `"Grade C"`
- Marks 35 or above → `"Grade D"`
- Below 35 → `"Failed"`

Challenge: If marks are below 0 or above 100, print `"Invalid Marks"`.

Question 3: Age and Gender Using Nested If-Else

Create two variables:

```
let age = 20;
let gender = "male";
```

Using nested `if-else`, check:

- If age is 18 or above:
  - If gender is `"male"`, print `"Adult Male"`.
  - Otherwise, print `"Adult Female"`.
- If age is below 18:
  - If gender is `"male"`, print `"Boy"`.
  - Otherwise, print `"Girl"`.

Try changing the age and gender values to test different conditions.

Question 4: Simple Calculator Using Switch

Create two variables and one operator variable.

```
let num1 = 20;
let num2 = 10;
let operator = "+";
```

Using a `switch` statement, perform the following operations:

- `+` → Addition
- `-` → Subtraction
- `*` → Multiplication
- `/` → Division
- `%` → Modulus

Print the calculated result.

If the operator is invalid, print `"Invalid Operator"`.

Note: Use `break` after each case.

Question 5: Loop with Break and Continue

Write a `for` loop that prints numbers from 1 to 10.

Perform these tasks:

1. Use `continue` to skip number 5.
2. Use `break` to stop the loop when the number reaches 8.
3. Print all the numbers that are not skipped and appear before the loop stops.

Challenge: Predict the output before running the code.

Instructions for your friend

- Solve all 5 questions in VS Code.
- Use only the conditions and concepts taught in class.
- Test your programs with different input values by changing variables.
- Understand how `break` and `continue` work.

Teacher's tip: Pay special attention to Question 2. Always check higher marks first (75, 60, 45, 35). Otherwise, the `else if` conditions may produce unexpected grades.

*/
