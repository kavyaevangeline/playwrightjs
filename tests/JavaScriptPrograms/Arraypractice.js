//add odd number
let arr=[6,7,1,8,3,9]
let sumodd=arr.reduce((x,y)=> {return y%2!==0?x+y:x},0)
console.log(sumodd)

//add odd number
let arr2=[7,9,2,3,8]
let sum=arr.reduce((acc,curr)=>{
    if(curr%2!==0){
        return acc+curr
    }
    return acc
})
console.log(sum);

//count the number of array
let arr3=[2,3,4,5]
let co=arr3.reduce((x,y)=>{return x+1;},0)
console.log(co);

//count the numbers in array
let arr4=["7",'i',8,89.0,8,`hj`]
let c01=arr4.reduce((x,y)=>{
    return typeof y==="number"?x+1:x
},0)
console.log(c01);

//divisible by 3 &5 and both
let arr5=[6,5,10,15,9]
let div3=arr5.filter(n=>n%3==0)
console.log(div3);
let div5=arr5.filter(n=>n%5==0)
console.log(div5);
let divboth=arr5.filter(n=>n%3==0 && n%5==0)
console.log(divboth);

//duplicate element occurence in array
let arr6=[5,5,7,2,9,2]
let dupl=arr6.reduce((acc,curr)=>{
     acc[curr]=(acc[curr]||0)+1//|| 0 → if undefined, start from 0
     return acc;
},{})
console.log(dupl);

//dupcate element
let arr7=[3,8,9,4,3,8]
let dupli=arr7.reduce((acc,curr)=>{
        acc[curr]=(acc[curr]||0)+1
        return acc
},{})

let orig=Object.keys(dupli).filter(key=>dupli[key]>1)//Check its value in object
console.log(orig);

//count of duplicates
let arr8=[6,9,3,4,3,9,6]
let duplic=arr8.reduce((acc,curr)=>{
    acc[curr]=(acc[curr]||0)+1
    return acc
},{})

let countdup=Object.values(duplic).filter(v=>v>1).length
console.log(countdup);


//duplicate element in an array
let arr9=[9,8,6,7,8,9]
let duplicate=[...new Set(arr9.filter((item,index)=>arr9.indexOf(item)!=index))]
console.log(duplicate);

//maximum number in an array
let arr10=[23,45,9,45]
let max=arr10.reduce((acc,curr)=>{return curr>acc?curr:acc})
console.log(max);

//min number in an array
let arr11=[7,9,5,32]
let min=arr11.reduce((acc,curr)=>{return curr<acc?curr:acc})
console.log(min);

//occurance of element in an array
let arr12=[4,7,3,4,3,4,3,4,6,7,7,7]
let occurance=arr12.reduce((x,y)=>{
    x[y]=(x[y]||0)+1
    return x
},{})
console.log(occurance);

//odd and even
let arr13=[4,5,3,2,6,8,7]
let odd=arr13.filter(x=>x%2!==0)
console.log(odd);
let even=arr13.filter(x=>x%2==0)
console.log(even);

//print only prime numbers
let arr14=[3,4,5,6,7,2]
let prime=arr14.filter(x=>{
    let count=0
    for(let i=1;i<=x;i++){
        if(x%i==0){
            count++
        }
    }

    return count==2
}
)
console.log(prime);


//remove duplicate in an array
let arr15=[2,4,2,3,5,4,3,6]
let unique=arr15.reduce((x,y)=>{
    x[y]=(x[y]||0)+1
    return x
},{})
let uni=Object.keys(unique).filter(key=>unique[key]<2)
console.log(uni);

//sorting of array
let arr16=[23,78,7878,21321,567757]
let sorting=arr16.sort((a,b)=>{return a-b})
console.log(sorting);
