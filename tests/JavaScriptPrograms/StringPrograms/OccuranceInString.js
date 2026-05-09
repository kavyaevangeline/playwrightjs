const str = "banana";
const freq1 = new Map();

for (let char of  str) {
  freq1.set(char, (freq1.get(char) || 0) + 1);
}
console.log(freq1);


//using forloop and object
let a = "javascript";
let count = {};
for (i of a) {
  if (count[i]) {
    count[i]++;
  } else {
    count[i] = 1;
  }
}
console.log(count);

//using for forof
let b = "javascript";
let cnt = {};
for (let i of b){
    cnt[i]=(cnt[i]?? 0)+1
}
console.log(cnt);

console.log('----------unique Elements--------');
let a1 = "javascript";
let count1 = {};

for (let i of a) {
  count1[i] = (count1[i] ?? 0) + 1;
}

for (let key in count1) {
  if (count1[key] === 1) {
    console.log(key + " --> " + count1[key]);
  }
}
console.log('----------duplicate Elements--------');

let a2 = "javascript";
let count2 = {};

for (let i of a2) {
  count2[i] = (count2[i] ?? 0) + 1;
}
for (let key in count2) {
  if (count2[key] > 1) {
    console.log(key + " --> " + count2[key]);
  }
}