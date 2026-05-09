// let s="asdfbgohsddaaefainv"
// freq={}
// for(let i=0;i<s.length;i++){
// let ch=s[i]
//     freq[ch]=(freq[ch]||0)+1
// }
// console.log(freq);

// const str = "banana";
// const freq1 = new Map();

// for (let char of str) {
//   freq1.set(char, (freq1.get(char) || 0) + 1);
// }

// console.log(freq1);


//using object
let a = "javascript";
let count = {};
for (let i = 0; i < a.length; i++) {
  if (count[a[i]]) {
    count[a[i]]++;
  } else {
    count[a[i]] = 1;
  }
}
console.log(count);