const numbers = [12, 45, 145, 25, 78, 89, 94];
const firstOut = numbers.shift();
console.log(numbers);
const secondOut = numbers.shift();
console.log(numbers);
const newArray = [];
newArray.push(firstOut)
newArray.push(secondOut)
console.log(newArray);