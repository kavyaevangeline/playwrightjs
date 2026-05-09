let a=[1,2,3,4,5]

for(let i=a.length-1;i>=0;i--){
    console.log(a[i]);
    
}
console.log('--------------------------');

//2nd method
let b=[1,2,3,4,5]
b.reverse()
console.log(b);

console.log('--------------------------');
let ar=[1,3,2,4,5]
let l=0
let r=ar.length-1
while(l<r){
    let temp=ar[l]
    ar[l]=ar[r]
    ar[r]=temp
    l++
    r--
}
console.log(ar);
console.log('--------------------------');
let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length/2;i++) {
    let temp = arr[i];
    arr[i] = arr[arr.length-1-i];
    arr[arr.length - 1 - i] = temp;
}

console.log(arr);
console.log('--------------------------');
let c=[1,2,3,4,5]
let d=c.length-1
for(let i=0;i<c.length;i++){
    console.log(c[d-i]);
    
}