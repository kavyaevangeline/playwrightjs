let a=[1,2,3,4,5,15,60,35]

let div3=a.filter(a=>a%3===0)
console.log("divisible by 3",div3)

let div5=a.filter(a=>a%5==0)
console.log("divisible by 5",div5)

let div3and5=a.filter(a=>a%3==0 && a%5==0)
console.log("divisible by 3 and 5",div3and5);


