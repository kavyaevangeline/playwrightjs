const a = [5, 2, 8, 1, 9, 3];

// Sort descending, pick index 1
let max = -Infinity;
let secondMax = -Infinity;

for (let i = 0; i < a.length; i++) {
  if (a[i] > max) {
    secondMax = max; // old max becomes secondMax
    max = a[i];
  } else if (a[i] > secondMax && a[i] !== max) {
    secondMax = a[i];
  }
}console.log("2nd Max:", secondMax); // 8


//2nd approach
const a1 = [5, 2, 8, 1, 9, 3];
let result = [...new Set(a1)].sort((x, y) => y - x)[2];
console.log("3rd Max:", result);

//3rd approach using funcitons

let arr=[1,-101,3,6,55,-2]
function secondMax(arr) {
  // edge cases
  if (arr.length === 0) return "Array is empty";
  if (arr.length === 1) return "Only one element, no second max";

  let max = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      second = max;
      max = arr[i];
    } else if (arr[i] > second && arr[i] !== max) {
      second = arr[i];
    }
  }

  // handles case like [5, 5, 5] — all duplicates
  if (second === -Infinity) return "No second max, all elements are same";
  return second;
}

console.log(secondMax([]));          // "Array is empty"
console.log(secondMax([5]));         // "Only one element, no second max"
console.log(secondMax([5, 5, 5]));   // "No second max, all elements are same"
console.log(secondMax([5, 2, 8]));   // 8