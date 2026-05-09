let a=[1,2,3,4,5]
let b=[6,7,8,9,10]
console.log(a.concat(b));
console.log('---------------------');

let ar=[1,2,3,4,5]
let br=[6,7,8,9,10]
ar.push(...br)
console.log(ar);
console.log('----------------------');

let arr=[3,4,5]
let brr=[7,8,9]
let result = [...arr, ...brr];
console.log(result);
console.log('---------------------------');

let a1 = [1, 2, 3];
let b1 = [4, 5, 6];

let result1 = [];

for (let i = 0; i < a1.length + b1.length; i++) {
    if (i < a1.length) {
        result1[i] = a1[i];
    } else {
        result[i] = b1[i - a1.length];
    }
}

console.log(result1);
