let str="js is a programming language"
let s=str.split(" ")
let lar=s[0]
for(i of s){
    if(lar.length<i.length)
    {
        lar=i
    }
}
console.log(lar);


//2nd approach
let str1="js is a programming language"
let res=str1.split(" ").reduce((a,b)=>a.length>=b.length? a:b)
console.log(res);

//3rd approach
let str2="js is a programming language"
let result1 = str2.split(" ").sort((a, b) => b.length - a.length)[0];

console.log(result1);
