let a = [1, 2, 3, 45, 9, 7];

// shift - removes first element
let s = a.shift();
console.log(a);   // [2, 3, 45, 9, 7]
console.log(s);   // 1

// unshift - adds elements at the front
let u = a.unshift(1);
console.log(a);   // [1, 2, 3, 45, 9, 7]
console.log(u);   // 6 (new length)

// pop - removes last element
let last = a.pop();
console.log(a);   // [1, 2, 3, 45, 9]
console.log(last); // 7

// push - adds elements at the end
let last1 = a.push(4, 5);
console.log(a);    // [1, 2, 3, 45, 9, 4, 5]
console.log(last1); // 7 (new length)

// splice
a.splice(1, 1);      // removes 1 item at idx 1 → [1, 3, 45, 9, 4, 5]
a.splice(1, 0, 9);   // insert 9 at idx 1      → [1, 9, 3, 45, 9, 4, 5]
a.splice(1, 2, 7, 8);// replace 2 items at idx 1 → [1, 7, 8, 45, 9, 4, 5]

console.log(a);