let a=[1,2,2,7,5,4,8,1,3,9]
const n=1

//sort
const srt=[...new Set(a)].sort((a,b)=>a-b);
//nth min
const nthmin=srt[n-1]
console.log(nthmin);

//nth max
const nthmax=srt[srt.length-n]
console.log(nthmax);


//using just sort withoutset
let a1 = [1,2,2,7,5,4,8,1,3,9]
let n1 = 2

let sorted = a1.sort((x, y) => x - y);

let n1thMin = sorted[n1 - 1];
let n1thMax = sorted[sorted.length - n1];

console.log('Nth Min: ' + n1thMin); 
console.log('Nth Max: ' + n1thMax);


//1st max and 1st min
// let mx=-Infinity
// let mn=+Infinity
// for(let i=0;i<b.length;i++){
//     if(mx<b[i]){
//         mx=b[i]
//     }
//     if(mn>b[i]){
//         mn=b[i]
//     }
// }
// console.log(mx +" "+mn);


for (let i=0; i<a.length;i++) {
    for (let j=0;j<a.length-i-1;j++) {
        if (a[j] > a[j + 1]) {
            // swap
            let temp = a[j];
               a[j]= a[j+1];
              a[j+1] = temp;
        }
    }
}
// let nthMin = a[0];
// let secthMin = a[1];
// let nthMax = a[a.length - n];
// let secthMax = a[a.length - n -1];
console.log('1st Min: ' + a[0]);               
console.log('2nd Min: ' + a[1]);                
console.log('1st Max: ' + a[a.length - 1]);     
console.log('2nd Max: ' + a[a.length - 2]); 

//for the nth max and nth min use this
let a_1 = [1,2,2,7,5,4,8,1,3,9];
let n_1 = 2;

// step 1 - bubble sort
for (let i = 0; i < a.length; i++) {
  for (let j = 0; j < a.length - i - 1; j++) {
    if (a[j] > a[j + 1]) {
      let temp = a[j];
      a[j] = a[j + 1];
      a[j + 1] = temp;
    }
  }
}

// step 2 - remove duplicates manually
let unique = [a[0]];
for (let i = 1; i < a.length; i++) {
  if (a[i] !== a[i - 1]) {
    unique.push(a[i]);
  }
}
// unique = [1,2,3,4,5,7,8,9]

// step 3 - pick nth
if (n > unique.length) {
  console.log("n is greater than array size");
} else {
  console.log(`${n}th Min: ` + unique[n - 1]);
  console.log(`${n}th Max: ` + unique[unique.length - n]);
}