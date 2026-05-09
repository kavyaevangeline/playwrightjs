let a=[7,4,3,78,9]

/*for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < a.length; j++) {
        if (a[i] > a[j]) {         
            let temp = a[i]
            a[i] = a[j]
            a[j] = temp
        }
    }
}
console.log(a)*/

//target
let tar=10

let t=a.filter(num=>num===tar)
console.log(t);

for(let i=0; i<a.length;i++){
   if( a[i]===tar){console.log('found');
   }
   else{console.log('not found');
   }
}