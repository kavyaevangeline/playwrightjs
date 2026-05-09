let s="treweaoiefveuurgvipeuru"

let freq=new Map()

for(let ch of s){
    freq.set(ch,(freq.get(ch)||0)+1)
}

for(let[key,value] of freq){
    if(value>1){
        console.log(`${key} → ${value}`);
    }
}

//2nd approach
let s = "banana";
let freq = {};

for (let ch of s) {
  freq[ch] = (freq[ch] || 0) + 1;
}

for (let key in freq) {
  if (freq[key] > 1) console.log(`${key} → ${freq[key]}`);
}

