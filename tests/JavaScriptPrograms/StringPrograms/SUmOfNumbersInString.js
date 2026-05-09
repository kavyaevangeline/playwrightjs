let a='123@&*^qsrdskfrooAADSFGPAI34576394'
let num=0

for(let i=0;i<a.length;i++){
    let ch=a[i]
    if(ch>='0' && ch<='9'){
        num+=Number(ch)
    }
}
console.log(num)

//2nd approach
let a1 = '123@&*^qsrdskfrooAADSFGPAI34576394';
let sum = 0;

for (let i = 0; i < a1.length; i++) {
  let code = a1[i].charCodeAt(0);
  if (code >= 48 && code <= 57) {
    sum += code - 48;  // charCode of '3' is 51, 51-48 = 3
  }
}

console.log(sum);