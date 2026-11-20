// for of and for in loop

// for (let i = 0; i < 5; i++)

// array
// for of = array

let num = [2, 34, 54, 34, 9];

for (let i = 0; i < num.length; i++) {
  //   console.log(num[i]);
}

for (let val of num) {
  //   console.log(val);
}

// object
// object = for in

let obj = {
  id: 1,
  name: "pm modi",
  age: 72,
  course: "fhakir baba",
};

// console.log(obj.name);

for (let profile in obj) {
  console.log(profile, ":", obj[profile]);
}




/*

# **JavaScript Day 10 – Homework 📝**


**Question 1: Print Array Elements**

Create an array containing 5 student names.

```
let students = ["Amit", "Priya", "Rahul", "Sneha", "Raj"];
```

Perform the following tasks:

1. Print all student names using a traditional `for` loop.
2. Print all student names using a `for...of` loop.
3. Print each student's name on a separate line.


**Question 2: Array Numbers Challenge**

Create an array:

```
let numbers = [12, 45, 23, 67, 89, 10];
```

Using a `for...of` loop:

1. Print all array elements.
2. Calculate the sum of all numbers.
3. Find the largest number in the array.
4. Find the smallest number in the array.

**Condition:** Don't use built-in methods to find the largest or smallest number.



**Question 3: Student Object**

Create an object containing the following student details:

```
let student = {
  name: "Amit",
  age: 22,
  course: "JavaScript",
  marks: 85,
  city: "Pune"
};
```

Perform these tasks:

1. Print the student's name using dot notation.
2. Print the student's age using bracket notation.
3. Use a `for...in` loop to print all keys and their values.
4. Print only the values of the object using a `for...in` loop.




**Question 4: Product Details Using Object**

Create an object representing an online shopping product.

Include these properties:

- `productName`
- `price`
- `category`
- `brand`
- `stock`

Using a `for...in` loop, print all properties and their values in this format:

```
productName : Mobile
price : 15000
category : Electronics
brand : Samsung
stock : 10
```



**Question 5: Array and Object Challenge**

Create an array containing three student objects.

```
let students = [
  { name: "Amit", age: 21, marks: 85 },
  { name: "Tejas", age: 22, marks: 92 },
  { name: "Raj", age: 20, marks: 75 }
];
```

Perform these tasks:

1. Use a `for...of` loop to access each student object.
2. Print each student's name, age, and marks.
3. Print only the names of all students.
4. Calculate the total marks of all three students.

*/
