let arr = [1, 2, 3, 4, 5];
let k = 2;

for (let i = 0; i < k; i++) {
  let first = arr[0];
  for (let j = 0; j < arr.length - 1; j++) {
    arr[j] = arr[j + 1];
  }
  arr[arr.length - 1] = first;
}

console.log(arr);

//2nd approach
let arr1 = [1, 2, 3, 4, 5];
let k1 = 2;

let result = [...arr1.slice(k1), ...arr1.slice(0, k1)];

console.log(result);

//3rd approach
let arr2 = [1, 2, 3, 4, 5];
let k2 = 2;

for (let i = 0; i < k2; i++) {
  arr2.push(arr2.shift()); // remove from front, add to back
}

console.log(arr2);