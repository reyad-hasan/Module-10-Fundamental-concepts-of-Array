
const nestedArray = [9, 8, 7, 6, [25], 4, 3, [22, 1, [22]], 7, 66, [9, 66]];
const flatArray = [];
for (const item of nestedArray) {
    if (Array.isArray(item)) {
        for (const value of item) {
            if (Array.isArray(value)) {
                for (const val of value) {
                    flatArray.push(val);
                }
            } else {
                flatArray.push(value);
            }
        }
    } else {
        flatArray.push(item);
    }
}

console.log(flatArray);



























const numbers = [87, 54, 12, 63, 41, 7, 51];

numbers.reverse()
// console.log(numbers);


const friends = ['abul', 'babul', 'cabul', 'dabul'];
const afterReverse = [];
for (const friend of friends) {
    // console.log(friend)
    afterReverse.unshift(friend);
    // console.log(afterReverse);
}


const digits = [1, 2, 3, 4, 5, 6];

for (let i = 0; i < digits.length; i++) {
    // console.log(i, digits[i]);
}

const reversedDigits = [];
// reverse for loop to get array elements
for(let i = digits.length -1; i >= 0; i--){
    console.log(i, digits[i])
    reversedDigits.push(digits[i]);
}