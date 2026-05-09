let a=[1,2,3,4,6,7]
let count=a[0]

for(let i=0;i<a.length;i++){
    while(count<a[i]){
        console.log(count);
        count++
    }
    count=a[i]+1
}