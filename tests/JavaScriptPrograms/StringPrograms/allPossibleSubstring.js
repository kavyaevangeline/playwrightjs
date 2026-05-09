let a='nitin'

for(let i=0;i<a.length;i++){
    for(let j=i+1;j<=a.length;j++){
        console.log(a.slice(i,j));
    }
}