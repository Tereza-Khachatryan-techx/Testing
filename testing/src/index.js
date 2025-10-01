export function max (a, b){
 return (a > b) ? a : b
}

export function fizzBuzz (n){
    if(n % 3 === 0 && n % 5 === 0) return 'FizzBuzz';
    if(n % 3 === 0) return 'Fizz';
    if(n % 5 === 0) return 'Buzz';
    return n.toString()
}

export function calculateAverage(numbers){
    if(numbers.length === 0) return NaN;
    return numbers.reduce((acc, i) => acc + i / numbers.length, 0)
}

export function factorial (n){
    if(n === 0 || n === 1) return 1
    if(n < 0) return undefined
    return n * factorial(n - 1);
}

export function isEven(n) {
    return n % 2 === 0 ? 'even' : 'odd'
}

export function reverse(str){
    if(str === '') return undefined
    return str.split('').reverse().join('')
}

export function isPalindrome(str) {
    let cleanStr =  str.toLowerCase().replace(/[^a-z0-9]/g, '')
    return cleanStr === cleanStr.split('').reverse().join('') 
} 

export function uniqueElements(arr){
    if(arr.length === 0) return undefined
    let result = []
    for(let i = 0; i < arr.length; i++) {
        if(!result.includes(arr[i])) {
            result.push(arr[i])
        }
    }
    return result 
}

export function titleCase (str){
    if(str === '') return ''
    return str.split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                .join(' ')
}

export function mostFrequent (arr){
    if(arr.length === 0) return undefined
    let obj = {}
    let maxCount = 0
    let res = null

    for(let x of arr){
        obj[x] = (obj[x] || 0) + 1
        if(obj[x] > maxCount){
            maxCount = obj[x]
            res = x
        }
    }
    return res
}

// export function removeFalsy(arr) {
//     if(arr.length === 0) return undefined
//     let result = []
//     for(let item of arr) {
//         if(!item == 0){
//             result.push(item)
//         }
//     }
//     return result
// }

export function removeFalsy(arr) {
    if(arr.length === 0) return undefined
    return arr.filter(Boolean)
}