let a = [1,2,3,4,5,6,7,5,4,6,3,3,5,2,1];
let m= new Map()
for(let i of a){
      m.set(i,(m.get(i)||0)+1)  
}
for(let[key,value]of m){
    if(value>1){
        console.log(key);       
    }
}

//2nd approach
let b = [1,2,3,4,5,6,7,5,4,6,3,3,5,2,1];
let duplicates = a.filter((item, index) => a.indexOf(item) !== index);
console.log([...new Set(duplicates)]);
