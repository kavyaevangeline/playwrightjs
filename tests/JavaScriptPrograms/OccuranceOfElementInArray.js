// let a=[1,2,3,4,5,6,7,5,4,6,3,3,5,2,1]
//     let m=new Map()
//     for(i of a){
//         if(m.has(i)){
//             m.set(i,m.get(i)+1)
//         }
//         else{
//             m.set(i,1)
//         }
//     }
//     console.log(m);
//     console.log('----------------------------');
    
//     let b = [1,2,3,4,5,6,7,5,4,6,3,3,5,2,1];

// let freq1 = new Map();

// for (let num of b) {
//     freq1.set(num, (freq1.get(num) || 0) + 1);
// }

// console.log(freq1);
// console.log('--------------------');
// let freq = {};

// for (let num of a) {
//     freq[num] = (freq[num] || 0) + 1;
// }
// console.log(freq);


//3rd approach
let c=[1,2,3,4,5,6,7,5,4,6,3,3,5,2,1]
let count={}

c.forEach(ele=>
{
    if(count[ele]){
        count[ele]++
    }
    else{
        count[ele]=1
    }
}
)
console.log(count);
for(let i in count){
    console.log(i +'--> '+count[i]);

}
