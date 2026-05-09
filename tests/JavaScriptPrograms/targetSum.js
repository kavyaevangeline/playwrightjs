let a=[2,3,4,5,65,4,6,21,8]
let tarSum=9
for(let i=0;i<a.length;i++){
    for(let j=i+1;j<a.length;j++){
        if(a[i]+a[j]===tarSum){
            console.log(i +':'+a[i]+ ' - '+j+':'+a[j]);
            
        }
    }
}