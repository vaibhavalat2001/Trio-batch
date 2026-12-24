// day 24:

// Part B: Array:

let num = [123, 23, 35, 324, 111, 125];

// console.log(num.sort());  // [111, 123, 125, 23, 324, 35]
// console.log(num)
// console.log(num.sort((a, b) => a - b).reverse()); // Ascending // [23, 35, 111, 123, 125, 324]

// console.log(num.sort((a, b) => b - a)); // descending

// ### Non-mutating methods: return new array
// slice, indexof, includes, concat, join

let number = [1, 2, 3, 9, 4];
// console.log(number.slice(1, 2));  // [3, 9, 4]  -2-1
// console.log(number)
// console.log(number);
// console.log(number.indexOf(3));
// console.log(number.indexOf(8)); // -1 (not found)
// console.log(number.includes(9));
// console.log(number.join("+")); //1+2+3+9+4
// console.log(number)

// ### forEach method
let value = [23, 4, 5, 3];

// for (let arr of value) {
//     console.log(arr ** 2)
// }

// value.forEach((a, b, c) => {
//   console.log(c);
// });

/*


# **JavaScript Day 24 – Homework 📝**

**Topics:** Sorting Arrays, Non-Mutating Array Methods (`slice`, `indexOf`, `includes`, `concat`, `join`) and `forEach()`.

### **Question 1 – Sorting an Array**

Create an array:

`let numbers = [45, 12, 89, 3, 25, 67];`

- Sort the numbers in ascending order using `sort()`.
- Sort the numbers in descending order using `sort()`.
- Print both results.

### **Question 2 – slice(), indexOf() and includes()**

Create an array:

`let fruits = ["apple", "banana", "mango", "orange", "grapes"];`

- Extract three elements using `slice()`.
- Find the index of `"mango"` using `indexOf()`.
- Search for `"banana"` using `includes()`.
- Search for `"pineapple"` using `includes()`.
- Print the original array and observe whether it changes.

### **Question 3 – concat() and join()**

Create two arrays:

- `let first = [10, 20, 30];`
- `let second = [40, 50, 60];`

Perform the following tasks:

- Combine both arrays using `concat()`.
- Convert the combined array into a string using `join("-")`.
- Print the original arrays and the combined result.

### **Question 4 – forEach() Method**

Create an array:

`let numbers = [2, 4, 6, 8, 10];`

Use `forEach()` to print the square of every number.

### **Question 5 – forEach() with Three Parameters**

Create an array:

`let marks = [75, 80, 65, 90, 85];`

Use `forEach()` and access all three callback parameters:

- First parameter: Print the current mark.
- Second parameter: Print the index.
- Third parameter: Print the complete array.


*/
