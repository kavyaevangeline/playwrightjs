let a='aagtsyrr'
let res=''
for(let i=0;i<a.length;i++){
    if(a[i]===a[i+1]){
        res+=a[i]+a[i+1]
        i++ 
    }
}
 console.log(res);