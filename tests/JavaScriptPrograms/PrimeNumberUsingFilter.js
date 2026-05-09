const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]

/*function isPrime(num) {
    if (num < 2) return false        // 0 and 1 are NOT prime
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false  // divisible → not prime
    }
    return true                      // not divisible by anything → prime
}

const primes = arr.filter(num => isPrime(num))
console.log(primes) */

//other way
const primes1=arr.filter(num => {
    let count=0
    for (let i=1; i<=num; i++) {
        if (num%i==0) {  
            count++
        }
    }
    return count==2         
})
console.log(primes1)