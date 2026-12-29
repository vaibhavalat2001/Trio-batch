// day 26: Destructuring, rest, and spread

// ## Destructuring: A clean way to extract values from arrays into variables.

let num = [2, 3, 43, 67];

// old way
let x = num[0];

// destructuring
let [m, n, o, p] = num;
// console.log(m, n);

// skip value
let [a, b, , c] = num;
// console.log(a, b, c)

// default value
let [y = 10, z] = [2, 3];
// console.log(y, z); // 2, 3

// swap value
let h = 1,
  i = 10;
[h, i] = [i, h];
// console.log(h, i); // 10, 1

// ### rest & spread
// rest: collect the value in array
function arr(...num) {
  console.log(num); // [2, 3, 4]
}
// arr(2, 3, 4);

// spread: expand the value of an array
let value = [3, 4, 5, 6];
let spread = [1, 2, ...value, 4];
// console.log(spread); // [1, 2, 3, 4, 5, 6, 4];

// combine the value
let combine = [...[1, 2], ...[3, 4, 5]];
// console.log(combine)

// pass function as a argument
let max = Math.max(...[3, 4, 54, 9]); 
// console.log(max); // 54

// ...spread = expand the array, ...rest = collect into the array
// destructuring:

// Multi-Dimensional Arrays
// An array contain other array

let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// console.log(matrix[2][2]); // 9

for (let row of matrix) {
  for (let col of row) {
    console.log(col);
  }
}



/* 

# **JavaScript Day 26 – Homework 📝**

**Topics:** Array destructuring, default values, swapping variables, rest and spread operators, and multidimensional arrays.

### **Question 1 – Array Destructuring**

Create an array: `let student = ["Asha", 21, "Pune", 85];`

- Use destructuring to store the name, age, city, and marks in separate variables.
- Destructure the array again, skipping the age.
- Try destructuring a fifth value with a default of `"Not available"`. Print the result.

### **Question 2 – Swap Two Variables**

Start with `let a = 10, b = 25;`

Use array destructuring to swap the values without creating a third variable. Print both values before and after the swap.

### **Question 3 – Rest and Spread**

Create a function named `showNumbers` that uses a rest parameter to collect any number of arguments and print them as an array.

Then create two arrays, `[10, 20]` and `[30, 40]`. Use spread to combine them into a new array with `5` at the beginning and `50` at the end. Print all three arrays.

### **Question 4 – Spread with Math.max()**

Create an array: `let scores = [42, 87, 65, 91, 38];`

Use the spread operator with `Math.max()` to find the highest score. Print the result without changing the original array.

### **Question 5 – Multidimensional Arrays**

Create a matrix:

```javascript
let matrix = [
  [2, 4, 6],
  [1, 3, 5],
  [7, 8, 9]
];
```

- Print the second element of the third row using indexing.
- Use nested `for...of` loops to print every element.
- Use the same loops to calculate and print the sum of all elements.
*/
