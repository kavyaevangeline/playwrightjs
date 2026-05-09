let s = "asdasdlknfAZXDCFRaotnnodv"
let result = s.split("").sort().join("");
console.log(result);




//without anynbuilt methods
const str = "JavaScriptJS";
const chars = [];
for (let i = 0; i < str.length; i++) {
    chars[i] = str[i];
}

// bubble sort 
for (let i = 0; i < chars.length; i++) {
    for (let j = 0; j < chars.length - i - 1; j++) {
        if (chars[j] > chars[j + 1]) {
            const temp = chars[j];
            chars[j] = chars[j + 1];
            chars[j + 1] = temp;
        }
    }
}
let result1 = "";
for (let i = 0; i < chars.length; i++) {
    result1 += chars[i];
}

console.log(result1);
