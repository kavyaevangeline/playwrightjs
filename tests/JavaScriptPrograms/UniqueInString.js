let a="nitin"

let freq=[]
for(let ch of a){
    freq[ch]=(freq[ch]||0) +1
}

for(let k in freq){
    if(freq[k]==1)
        console.log(`${k} -> ${freq[k]}`);
        
}

// let b="asdrowefncerroagtv"
// let unique = [...new Set(b)];

// console.log(unique);