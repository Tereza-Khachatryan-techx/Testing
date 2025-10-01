import {describe, test, it, expect} from 'vitest'
import { 
    calculateAverage, 
    factorial, 
    fizzBuzz, 
    max, 
    isEven, 
    reverse, 
    isPalindrome, 
    uniqueElements, 
    titleCase,
    mostFrequent,
    removeFalsy
} from '../src';

describe('max', () => {
    it('should return the first argument if it is greater', () => {
        //AAA => Arange (turn on TV)-Act(press the power btn)-Assert(verifiy TV is off)
        // //Arange
        // const a = 2;
        // const b = 1;
        // //Act
        // const result = max(a, b)
        // //Assert
        // expect(result).toBe(2)

        //short 
        expect(max(2, 1)).toBe(2);
    })
    it('should return the second argument if it is greater', () => {
        expect(max(1, 2)).toBe(2)
    })
    it('should return the first argument if arguments are equal', () => {
        expect(max(1, 1)).toBe(1)
    })
}) 

describe('fizzBuzz', () => {
    it('Should return fizzBuzz if arg is divisible by 3 and 5', () => {
        expect(fizzBuzz(15)).toBe('FizzBuzz')
    })
    it('Should return Buzz if arg is divisible by 5', () => {
        expect(fizzBuzz(5)).toBe('Buzz')
    })
    it('Should return Fizz if arg is divisible by 3', () => {
        expect(fizzBuzz(3)).toBe('Fizz')
    })
    it('Should return argiment as a string if it is not divisible by 3 and 5', () => {
        expect(fizzBuzz(1)).toBe('1')
    })
})

describe('calculateAverage', () => {
    it('Should return NaN if given an empty array', () => {
        expect(calculateAverage([])).toBe(NaN)
    })
    it('Should calculate the average of an array with a single element', () => {
        expect(calculateAverage([1])).toBe(1)
    })
    it('Should calculate the average of an array with two elements', () => {
        expect(calculateAverage([1, 2])).toBe(1.5)
    })
    it('Should calculate the average of an array with three elements', () => {
        expect(calculateAverage([1, 2, 3])).toBe(2)
    })
})

describe('factorial', () => {
    it('Should return 1 if given 0', () => {
        expect(factorial(0)).toBe(1)
    })
    it('Should return 1 if given 1', () => {
        expect(factorial(1)).toBe(1)
    })
    it('Should return 2 if given 2', () => {
        expect(factorial(2)).toBe(2)
    })
    it('Should return 6 if given 3', () => {
        expect(factorial(3)).toBe(6);
    })
    it('Should return 24 if given 4', () => {
        expect(factorial(4)).toBe(24);
    })
    it('Should return undefined if given a negative number', () => {
        expect(factorial(-1)).toBeUndefined();
    })
})

describe('isEven', () => {
    it('Should return odd if false', () => {
        expect(isEven(2)).toBe('even')
    })
    it('Should return even if true', () => {
        expect(isEven(3)).toBe('odd')
    })
})

describe('reverse', () => {
    it('Should return undefined if thereis not string', () => {
        expect(reverse('')).toBeUndefined()
    })
    it('Should reverse a regular string', () => {
        expect(reverse('hello')).toBe('olleh');
    });
})

describe ('isPalindrome', () => {
    it('Should return true for a simple raceacar', () => {
        expect(isPalindrome('racecar')).toBe(true)
    })
    it('Should return true for a case-insensitive palindrome', () => {
        expect(isPalindrome('RaceCar')).toBe(true);
    });
    it('Should return false for a non-palindrome', () => {
        expect(isPalindrome('hello')).toBe(false);
    });
})

describe('uniqueElements', () => {
    it('Should return undefined if array is empty', () => {
        expect(uniqueElements([])).toBeUndefined()
    })
    it('Should return [1, 2, 3, 5] if array is [1, 2, 3, 3, 5, 5]', () => {
        expect(uniqueElements([1, 2, 3, 3, 5, 5])).toEqual([1, 2, 3, 5])
    })
    it('Should return ["a", "b", "c"] if array is ["a", "a", "b", "c]', () => {
        expect(uniqueElements(["a", "a", "b", "c"])).toEqual(["a", "b", "c"])
    })
})

describe('titleCase', () => {
    it('Should return empty string if string is empty', () => {
        expect(titleCase('')).toBe('')
    })
    it('Should return Hello World if string is hello world', () => {
        expect(titleCase('hello world')).toBe('Hello World')
    })
    it('Should return Hello World if string is hEllo woRld', () => {
        expect(titleCase('hEllo woRld')).toBe('Hello World')
    })
    it('Should return Hello World if string is HELLO WOLD', () => {
        expect(titleCase('HELLO WORLD')).toBe('Hello World')
    })
})

describe('mostFrequent', () => {
    it('Should return undefined if given array is empty', () => {
        expect(mostFrequent([])).toBeUndefined()
    })
    it('Should return 3 if given array is [1, 1, 2, 2, 3, 3, 3, 3]', () => {
        expect(mostFrequent([1, 1, 2, 2, 3, 3, 3, 3])).toBe(3)
    })
    it('Should return a if given array is ["a", "b", "a", "c", "a"]', () => {
        expect(mostFrequent(["a", "b", "a", "c", "a"])).toBe("a")
    })
    it('Should return true if given array is [true, false, true, true]', () => {
        expect(mostFrequent([true, false, true, true])).toBe(true)
    })
})

describe('removeFalsy', () => {
    it('Should return undefined if given array is empty', () => {
        expect(removeFalsy([])).toBeUndefined()
    })
    it('Should return [1, 2, 3] if given array is [0, 1, false, 2, "", 3]', () => {
        expect(removeFalsy([0, 1, false, 2, "", 3])).toEqual([1, 2, 3])
    })
    it('Should return ["a", "b"] if given array is ["a", null, "b", undefined]', () => {
        expect(removeFalsy(["a", null, "b", undefined])).toEqual(["a", "b"])
    })
    it('Should return ["hello", true] if given array is [NaN, "hello", "", true]', () => {
        expect(removeFalsy([NaN, "hello", "", true])).toEqual(["hello", true])
    })
})