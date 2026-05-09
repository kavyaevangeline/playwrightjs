let arr = [-90, -4, -5, -1, 6, -9]
//ffind the 2nd max
let firstmax = -Infinity
let secondmax = -Infinity

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > firstmax || firstmax == undefined) {
        secondmax = firstmax
        firstmax = arr[i]
    }
    else if (arr[i] > secondmax && arr[i] != firstmax) {
        secondmax = arr[i]
    }
}
console.log(secondmax);


