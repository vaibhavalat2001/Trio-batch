// day 19: rest parameter

function arr(...a) {
  let add = 0;
  for (let sum of a) {
    add += sum;
  }
  return add;
}

console.log(arr(1, 2, 3, 23, 43, 34));  // 
