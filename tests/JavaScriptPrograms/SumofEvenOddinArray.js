let a=[1,2,4,6,7,7,9]

let even=0
let odd=0
for(i of a){
    if(i%2==0){
        even+=i
    }
    else{
        odd+=i
    }
}
console.log('even sum :'+even +' ,'+'odd sum :'+odd);
 //reduce approach

let even1 = a.reduce((sum, num) => num % 2 === 0 ? sum + num : sum, 0);
let odd1  = a.reduce((sum, num) => num % 2 !== 0 ? sum + num : sum, 0);

console.log('Even Sum: ' + even1); // 12
console.log('Odd Sum: ' + odd1); 