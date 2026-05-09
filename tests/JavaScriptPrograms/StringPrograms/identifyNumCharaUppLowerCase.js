let s='123@&*^qsrdskfrooAADSFGPAI'
let Ucase=''
let lcase=''
let num=''
let splcase=''

for(let i=0;i<s.length;i++){
    let ch=s[i]
if(ch>='A' && ch<='Z'){
    Ucase+=ch
}
else if(ch>='a' && ch<='z'){
    lcase+=ch
}
else if(ch>='0'  && ch<='9'){
    num+=ch
}
else{
    splcase+=ch
}
}

console.log(Ucase);
console.log(lcase);
console.log(num);
console.log(splcase);



