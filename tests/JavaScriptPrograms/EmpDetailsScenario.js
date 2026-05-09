let empDetails=[
{id:"1",name:"user22",age:"26",work:"programmer"},
{id:"2",name:"user23",age:"28",work:"programmer"},
{id:"3",name:"user24",age:"40",work:"Manager"},
{id:"4",name:"user25",age:"35",work:"Lead"},
{id:"5",name:"user26",age:"38",work:"tester"},
{id:"6",name:"user27",age:"50",work:"programmer"}
];


let a=empDetails.filter(ele =>ele.age>35)
console.log(a);

//to convert the work to uppercase
let d=empDetails.map(ele=>ele.work.toUpperCase())
console.log(d);


let d1 = empDetails.map(emp => ({...emp, work: emp.work.toUpperCase()}));
console.log(d1);


//sort acc to age
let b=empDetails.sort((a,b)=>a.age-b.age)
console.log(b);
//sort acc to age in desc order
let c=empDetails.sort((a,b)=>b.age-a.age)
console.log(c);
