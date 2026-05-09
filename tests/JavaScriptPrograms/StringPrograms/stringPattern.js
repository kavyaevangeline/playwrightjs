let s='selenium'
for(let i=0;i<s.length+1;i++){
    let str=''
    for(let j=0;j<i;j++){
       str+=s[j]
      }
      console.log(str);
      
}
//------------------using slice-------------------
console.log('----slice()----------');

let s1='selenium'
for(let i=0;i<s1.length;i++){
   console.log(s1.slice(0,i+1));
    
}