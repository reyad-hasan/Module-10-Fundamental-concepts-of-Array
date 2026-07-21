const friends = ['Ridwan', 'Rone', 'Reyad'];
console.log(friends);
console.log(friends.length); //friends length use .length
console.log(friends.indexOf('Rone')); //find index number use indexOf
friends[0] = 'Tanvir'; // change value [0] by index
console.log(friends);
friends.push('Hasan'); //add one item
friends.pop(); // remove last item by pop()
friends.unshift('Tamim') //add first item use unshift()
friends.shift();
console.log(friends);
console.log(Array.isArray(friends));
console.log(friends.includes('Rone')); 10

// for loop 11
for (let i = 0; i < friends.length; i++) {
    console.log(friends[i]);
}

// while loop 12
let i = 0;
while (i < friends.length) {
    console.log(friends[i]);
    i++;
}

// do while loop 12
let i = 0;
do {
    console.log(friends[i], '==do while loop');
    i++;
} while (i < friends.length);


//-----------------------Intermediate--------------
// 1. Combine two arrays into one new array. Log the result.
const friends = ['Ridwan', 'Tanvir', 'Reyad'];
const friends2 = ['Rone', 'Reyad', 'Rohman'];
const combine2Array = friends.concat(friends2);
console.log(combine2Array);

// 2. Take a portion of an array (not the whole thing) without changing the original. Log the 
const copyArray = combine2Array.slice(2,5);
console.log(copyArray);

// 3. Turn an array of words into a single sentence string.
// Expected: a string like "word word word"
const singleArray = ['Word', 'Word', 'Word'];
const arrayToString = singleArray.join('--');
console.log(arrayToString);

console.log(Array.isArray(singleArray));
console.log(Array.isArray(arrayToString));

// 5. Reverse an array of at least 5 items. Log the result.
const friends = ['Ridwan', 'Tanvir', 'Reyad', 'Hasan', 'Rohman'];
const reverse = friends.reverse();
console.log(reverse);
const sorted = friends.sort();
console.log(sorted);

// 7. Sort an array of numbers in ascending order, keeping numeric order correct (not string order).
const numbers = [22, 4, 6, 99, 1, 23, 5];
numbers.sort((a, b) => a - b);
console.log(numbers);

const numbers = [22, 4, 6, 99, 1, 23, 5];
for (const number of numbers) {
    if (number > 10) {
        console.log(number);
    }
}
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 10) {
        console.log(numbers[i]);
    }
}

const numbers = [22, 4, 6, 99, 1, 23, 5];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    number = numbers[i];
    sum = sum + number;
}

let i = 0;
while (i < numbers.length) {
    number = numbers[i];
    sum = sum + number;
    i++;
}

let i = 0;
do {
    number = numbers[i];
    sum = sum + number;
    i++;
} while (i < numbers.length)
console.log(sum);

// 1. Given an array of numbers, remove duplicates and log the unique values only.
const numbers = [22, 4, 6, 99, 22, 23, 5, 4];
const unique = [];
for (const number of numbers) {
    if(!unique.includes(number)){
        unique.push(number);
    }
}
console.log(unique);

// 2. Given an array of mixed values (numbers and strings), separate them into two arrays and log both.
const mixeds = ['Ridwan',22, 4, 6, 99, 'Hasan', 22, 23, 5, 4, 'Tanvir', 'Reyad'];
const string = [];
const number = [];
for(const separate of mixeds){
    if(typeof separate === 'number'){
        number.push(separate);
    }
    if(typeof separate === 'string'){
        string.push(separate);
    }
}
console.log(string);
console.log(number);

// 3. Given an array of numbers, find the largest and smallest value without using 
// Math.max or Math.min directly on the whole array (use a loop).
const numbers = [9, 8, 7, 6, 25, 4, 3, 22, 1, 22, 7, 66, 9, 66];
let largest = numbers[0];
let smallest = numbers[0];
for (const number of numbers) {
    if (number > largest) {
        largest = number;
    }
    if (number < smallest) {
        smallest = number;
    }
}
console.log(largest);
console.log(smallest);

// 4. Flatten a nested array (array containing arrays) into a single flat array.
// Expected: [1,2,3,4,5,6] from something like [1,[2,3],[4,[5,6]]]
const insideArray = [1, [2, 3], [4, [5, 6]]];
const oneArray = [];
for (const item of insideArray) {
    if (Array.isArray(item)) {
        for (const value of item) {
            if (Array.isArray(value)) {
                for (const val of value) {
                    oneArray.push(val);
                }
            }
            else {
                oneArray.push(value);
            }
        }
    }
    else {
        oneArray.push(item);
    }
}
console.log(oneArray);


// 5. Rotate an array left by one position (first item moves to the end). Log the result.
// Expected: [2,3,4,5,1] from [1,2,3,4,5]
const numbers = [1,2,3,4,5];
const first = numbers.shift();
console.log(first);
console.log(numbers);
numbers.push(first);
console.log(numbers);