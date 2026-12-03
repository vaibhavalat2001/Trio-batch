// day 17: functions

// let length1 = 5, breadth1 = 3;
// let area1 = length1 * breadth1;
// console.log(area1); // 15

// let length2 = 10, breadth2 = 4;
// let area2 = length2 * breadth2;
// console.log(area2); // 40

// let length3 = 7, breadth3 = 2;
// let area3 = length3 * breadth3;
// console.log(area3); // 14

// 1 ### normal function:  we can call the function before declaration.
// console.log(rectangle(3, 5));   // 15

function rectangle(length, breadth) {
  let area = length * breadth;
  //   console.log(`Area of rectangle: ${area}`);
  return area;
}

// console.log(rectangle(6, 7));   // 42
// console.log(rectangle(1, 9));   // 9

// 2. ### function expression

// console.log(area(5));    // we can't access area before the initilazation
let area = function areaSquare(side) {
  let area = side * side;
  return area;
};

// console.log(age);   // 
let age = 20;


// 4. ### arrow function (fat arrow function);

let square = (value) => {
  return value * value;
};
// console.log(square(9)); // 81

let bill = (unit) => unit * 5.12;
// console.log(bill(4));   // 20.48

// ### 