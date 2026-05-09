// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler


//using inbuilt method
const s=[1,2,3,4,5]
const odd=s.filter((n)=>n%2!==0)
const sum=odd.reduce((acc,n)=>acc+n,0)
console.log(odd)
console.log(sum)

//without inbuilt method

const a=[1,34,54,11,21]
let sum1=0;
for(let i=0;i<a.length;i++){
    if(i%2!=0)
    console.log(a[i]);
    sum1+=a[i]
} 
console.log(sum)