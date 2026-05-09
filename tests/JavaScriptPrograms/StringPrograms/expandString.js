//expand
let s='s2d5g4c1f3'
let res=''//output in same line
for(let i=0;i<s.length;i=i+2){
  //  let count=s[i+1]-'0'
  let count=Number(s[i+1])
    for(let j=0;j<count;j++){
       res+=s[i]
          //  console.log(s[i]); 
        }
    }
    console.log(res);
 //---------------------------------------------------------------------------   
console.log('-----using regx methods---------');

let s1='s2d5g4c1f3'
let res1=''
let char=s1.replace(/[^a-zA-Z]/gi,'')
let num=s1.replace(/\D/gi,'')
for(let i=0;i<s1.length;i++){
    let num1=Number(num[i])
    for(let j=0;j<num1;j++){
       res1+=char[i]
    }
}
console.log(res1);