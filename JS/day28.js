// day 28: Object: methods, this keyword, crud on object
// An object is a collection of key-value pairs. Arrays store ordered data; objects store named data.

// 1. creating object
let profile = {
  name: "Vaibhav",
  age: 25,
  course: "MERN stack",
};

// 2. Accessing Property
let obj = {
  "greet function": (a, b) => a * b,
  value: [2, 3, 4, 4],
};
let val = "value"; // key is a variable
// console.log(obj[val])
// console.log(obj.value)
// console.log(obj["greet function"])

// 3. Create, Read, Update, delete,
// ## object create
let bio = {
  name: "Viru",
  age: 14,
  class: 8,
};

// ## read
// console.log(bio);
// console.log(bio.name)
// console.log(bio.age)
// console.log(bio.class)

// ## update
// console.log(bio);
bio.class = 9;
// console.log(bio)

// ## add
// console.log(bio)
bio.city = "Yavatmal";
// console.log(bio)

// ## delete
// console.log(bio);
delete bio.age;
// console.log(bio);

// 4. Methods - function inside object
// when object property value is function. we call it function/method.

let calculator = {
  add: function (a, b) {
    return a + b;
  },
  sub: (a, b) => a - b,
};

// console.log(calculator.add(4, 5));  // 9
// console.log(calculator.sub(7, 5));  // 2

let operation = {
  mul(a, b) {
    return a * b;
  },

  div(a, b) {
    return a / b;
  },
};

// console.log(operation.div(2, 3))
// console.log(operation.mul(2, 3))

// ## this keyword: this refers to the object itself.
let person = {
  name: "Gabber",
  greet() {
    return console.log("Hello, " + this.name);
  },
};
person.greet();

/*

# **JavaScript Day 28 – Homework 📝**

**Topics:** Objects, Property Access, CRUD Operations, Object Methods, and the `this` Keyword.

### **Question 1 – Create and Access an Object**

Create an object named `student` with the following properties:

- `name`
- `age`
- `course`
- `city`

Perform the following tasks:

- Print the complete object.
- Access and print each property using dot notation.
- Store `"course"` in a variable and access that property using bracket notation.

### **Question 2 – Object CRUD Operations**

Create an object named `mobile` with these properties:

- `brand: "Samsung"`
- `model: "Galaxy"`
- `price: 20000`

Perform the following operations:

- **Create:** Create the object.
- **Read:** Print its properties.
- **Update:** Change the price to `25000`.
- **Add:** Add a new property named `color`.
- **Delete:** Remove the `model` property.

Print the object after each operation.

### **Question 3 – Methods Inside an Object**

Create an object named `calculator` with four methods:

- `add(a, b)` – returns addition.
- `sub(a, b)` – returns subtraction.
- `mul(a, b)` – returns multiplication.
- `div(a, b)` – returns division.

Call all four methods with different numbers and print their results.

### **Question 4 – Using the&#x20;**`this`**&#x20;Keyword**

Create an object named `employee` with the following properties:

- `name: "Amit"`
- `age: 25`
- `salary: 30000`

Create a method named `getDetails()` that uses `this` to access the object's properties and prints the employee's name, age, and salary.

### **Question 5 – Object Method Practice**

Create an object named `bankAccount` with:

- `accountHolder: "Amit"`
- `balance: 5000`

Create two methods:

- `deposit(amount)` – add the given amount to the balance.
- `withdraw(amount)` – subtract the given amount from the balance.

Use `this.balance` inside both methods. Call both methods and print the updated balance after each operation.

*/
