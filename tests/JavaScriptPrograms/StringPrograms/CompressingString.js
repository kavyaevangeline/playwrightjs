let s='aaabcbbdeibuyy'
let count=1;
for(let i=0;i<s.length;i++){
    if (s[i]===s[i+1]){
        count++;
    }
    else{
        console.log(s[i]+" "+count);  
        count=1
    }
}