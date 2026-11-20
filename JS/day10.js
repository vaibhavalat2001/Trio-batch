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

