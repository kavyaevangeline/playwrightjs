//first latter uppercase
let s='java is a programming lang'
let s1=s.split(" ")
let output=''
for(let i=0;i<s1.length;i++){
    let ch=s1[i]
   output+=ch.charAt(0).toUpperCase()+ch.slice(1)+' '    
}
console.log(output);

//--------------------------------or---------------------------
let st='java is a programming lang'
let st1=s.split(" ")

for( i of st1){    
  let char =i[0].toUpperCase()+i.substring(1)
console.log(char);
}
//------------------map,  method-----------------------------------------------
console.log('------map ()---------------------');

let a='java is a programming lang'
let aa=a.split(" ").map((ele =>ele[0].toUpperCase()+ele.slice(1))).join(' ')
console.log(aa);