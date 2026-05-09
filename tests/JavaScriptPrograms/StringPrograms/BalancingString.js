    let a="(())"
    let map=new Map()
    for(let i=0;i<a.length;i++){
        let ch=a[i]
        let lastkey=[...map.keys()].at(-1)
        let lastVal = map.get(lastkey);
        if((ch===')' && lastVal==='(')||(ch==='}' && lastVal==='{') || (ch === ']' && lastVal === '[')) {
            map.delete(lastkey)
        }
        else{
            map.set(i,ch)
        }}
        if(map.size===0){
            console.log('yes');
        }
        else{
            console.log('no');
        }
                                                                                                                                    