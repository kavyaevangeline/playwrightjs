let a = [1, 2, 3];
let b = [4, 5, 6];

let result = [];

for (let i=0; i<a.length; i++) {
    result[i] = a[i] + b[i];
}

console.log(result);

console.log('---------------------');
let a1 = [1, 2, 3];
let b1 = [4, 5, 6];

let sum = 0;

for (let i = 0; i < a1.length; i++) {
    sum += a1[i];
}

for (let i = 0; i < b1.length; i++) {
    sum += b1[i];
}

console.log(sum);
console.log('---------------------');
let a2 = [1, 2, 3, 7];
let b2 = [4, 5];

let max = a2.length >= b2.length ? a2 : b2;
//?? is a nullish operator
let result2 = max.map((_, i) => (a2[i] ?? 0) + (b2[i] ?? 0));

console.log(result2); // [5, 7, 3, 7]

// let maxlen=Math.max(a2.length,c.length)
// for(let i=0;i<maxlen;i++){
//     let valA=a2[i]??0
//     let valB=b2[i]??0
//     output[i]=valA+valB
//     console.log(output);
    
// }

//using for loop approach
/*let a = [1, 2, 3, 7];
let b = [4, 5];
let result = [];

for (let i = 0; i < Math.max(a.length, b.length); i++) {
  result.push((a[i] ?? 0) + (b[i] ?? 0));
}

console.log(result);*/


//using array.from
/*let a = [1, 2, 3, 7];
let b = [4, 5];

let result = Array.from(
  { length: Math.max(a.length, b.length) },
  (_, i) => (a[i] ?? 0) + (b[i] ?? 0)
);

console.log(result);*/

//using the function approach
let output=[]
let sarray=[]

function sumosArray(b,c){
    if(b.length>c.length){
        sarray=c
        return b
    }
    else{
        sarray=b
        return c
    }
}
let larray= sumosArray(b,c)
larray.map((ele, index) => {
    output.push((ele) + (sarray[index] ?? 0));
});