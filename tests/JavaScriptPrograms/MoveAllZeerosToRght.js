let a=[11,2,3,4,0,0,12,1,0,34]
let left=0
for(let i=0;i<a.length;i++){
    if(a[i]!==0){
        let temp=a[left]
        a[left]=a[i]
        a[i]=temp
        left++
    }
    }
console.log(a)

//2nd approach-  not a good  approach
let b=[11,2,3,4,0,0,12,1,0,34]
let count=0
for(let i=0;i<b.length;i++){
    if(b[i]!==0){
[b[count],b[i]]=[b[i],b[count]]
count++
}
}
console.log(b);


//3rd approach inbuilt method
let arr = [0, 1, 0, 3, 12, 0, 5];

let result = arr.sort((a, b) => {
  if (a === 0) return 1;   // push zeros to right
  if (b === 0) return -1;  // keep non-zeros left
  return 0;                // preserve relative order among non-zeros
});

console.log(result);