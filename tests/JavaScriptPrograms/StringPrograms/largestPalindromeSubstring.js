let a = 'nitin'
let largest = ""
for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j <= a.length; j++) {
        let pbsubstr = a.slice(i, j)
        let temp = pbsubstr.split("").reverse().join('')
        if (pbsubstr === temp && pbsubstr.length > largest.length) {
            largest = pbsubstr;   
        }
    }
} 
console.log(largest);
