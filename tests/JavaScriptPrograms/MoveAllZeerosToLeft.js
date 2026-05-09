let b1 = [11, 2, 3, 4, 0, 0, 12, 1, 0, 34];
let count1 = 0;
for (let i = 0; i < b1.length; i++) {
  if (b1[i] === 0) {  // ✅ only change — look for zeros now
    [b1[count1], b1[i]] = [b1[i], b1[count1]];
    count1++;
  }
}
console.log(b1);

//2nd approach - 
let b = [11, 2, 3, 4, 0, 0, 12, 1, 0, 34];
let count = 0;

for (let i = 0; i < b.length; i++) {
  if (b[i] === 0) {
    let temp = b[count];
    b[count] = b[i];
    b[i] = temp;
    count++;
  }
}

console.log(b);