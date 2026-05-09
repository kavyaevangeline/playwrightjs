let a = [1,2,3,4,5,6,7,5,4,6,3,3,5,2,1];

let freq = new Map();

for (let num of a) {
    freq.set(num, (freq.get(num) || 0) + 1);
}

for (let [num, count] of freq) {
    if (count === 1) {
        console.log(num);
    }
}

//2ndapproach
let freq1 = {};

for (let num of a) {
    freq1[num] = (freq1[num] || 0) + 1;
}

for (let num of a) {
    if (freq1[num] === 1) {
        console.log(num);
    }
}