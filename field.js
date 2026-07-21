// 5. Rotate an array left by one position (first item moves to the end). Log the result.
// Expected: [2,3,4,5,1] from [1,2,3,4,5]
const numbers = [1,2,3,4,5];
const first = numbers.shift();
console.log(first);
console.log(numbers);
numbers.push(first);
console.log(numbers);