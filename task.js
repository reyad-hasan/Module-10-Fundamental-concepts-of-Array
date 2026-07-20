// -----------------------Beginner----------------------
// 1. Create an array with 3 items of your choice. Log it.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends);

// 2. Log the length of the array from Task 1.
const numberOfArray = friends.length;
console.log(numberOfArray);

// 3. Log the item at index 0 and index 2 of the array.
const indexOf0 = friends.indexOf('Ridwan Tanvir');
const indexOf2 = friends.indexOf('Reyad');
console.log('index of Ridwan Tanvir =', indexOf0, 'index of Reyad = ', indexOf2);

// 4. Change the item at index 1 to a new value. Log the array.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends);
friends[1] = 'Rani Rahman';
console.log(friends);

// 5. Add one item to the end of the array. Log the array.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends);
friends.push('Kamrul Hasan');
console.log(friends);

// 6. Remove the last item from the array. Log the array and the removed value.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends);
friends.pop();
console.log(friends);

// 7. Add one item to the start of the array. Log the array.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends);
friends.unshift('Rifat Hasan');
console.log(friends);

// 8. Remove the first item from the array. Log the array and the removed value.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends);
friends.shift();
console.log(friends);

// 9. Check whether the array contains a specific value. Log true or false.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends.includes('Rone Rahman'));

// 10. Find the position of a specific value in the array. Log the number.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
console.log(friends.indexOf('Rone Rahman'));

// 11. Loop through the array with a for loop and log each item.
const friends = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
// for of loop
for (const friend of friends) {
    console.log(friend);
}
// normal for loop
for (let i = 0; i < friends.length; i++) {
    console.log(friends[i]);
}
// 12. Loop through the array with a while loop and log each item.
let i = 0;
while (i < friends.length) {
    console.log(friends[i]);
    i++;
}
// do while loop
do {
    console.log(friends[i]);
    i++
} while (i < friends.length);


// -----------------------Intermediate----------------------
// 1. Combine two arrays into one new array. Log the result.
const friends1 = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad'];
const friends2 = ['Ridwan', 'hasan', 'Rahman'];
const concatArray = friends1.concat(friends2);
console.log(concatArray);

// 2. Take a portion of an array (not the whole thing) without changing the original. Log the result.
const friends1 = ['Ridwan Tanvir', 'Rone Rahman', 'Reyad', 'hasan', 'Tamim'];
console.log(friends1.slice(1, 4));

// 3. Turn an array of words into a single sentence string.
const friends1 = ['Ridwan', 'Rone', 'Reyad', 'hasan', 'Tamim'];
const stringArray = friends1.join(', ');
console.log(stringArray);

// 4. Check two variables (one array, one not) and log whether each is an array.
const friends1 = ['Ridwan', 'Rone', 'Reyad', 'hasan', 'Tamim'];
const names = 'Ridwan and Rone';
console.log(Array.isArray(friends1));
console.log(Array.isArray(names));

// 5. Reverse an array of at least 5 items. Log the result.
const friends1 = ['Ridwan', 'Rone', 'Reyad', 'hasan', 'Tamim'];
console.log(friends1.reverse());

// for of loop
const reverseFriends = [];
for (const friend of friends1) {
    reverseFriends.unshift(friend);
}
console.log(reverseFriends);

// 6. Sort an array of names alphabetically. Log the result.
const friends1 = ['Ridwan', 'Rone', 'Reyad', 'hasan', 'Tamim', 'Abdullah'];
const friendsSort = friends1.sort();
console.log(friendsSort);

// 7. Sort an array of numbers in ascending order, keeping numeric order correct (not string order).
const numbers = [9, 8, 7, 6, 5, 4, 3, 2, 1, 66];
const sortNumbers = numbers.sort();
console.log(sortNumbers);

// 8. Given an array of numbers, log only the values greater than 10, using a loop.
const numbers = [9, 8, 7, 6, 25, 4, 3, 22, 1, 66];
for (const number of numbers) {
    if (number > 10) {
        console.log(number);
    };
}

// 9. Given an array of numbers, calculate and log the total sum, using a loop.
const numbers = [9, 8, 7, 6, 25, 4, 3, 22, 1, 66, 9];
let sum = 0;
for (const number of numbers) {
    sum = sum + number;
}
console.log(sum);


// -----------------------Advanced----------------------
// 1. Given an array of numbers, remove duplicates and log the unique values only.
const numbers = [9, 8, 7, 6, 25, 4, 3, 22, 1, 22, 7, 66, 9, 66];
let unique = [];
for (const number of numbers) {
    if (!unique.includes(number)) {
        unique.push(number);
    };
}
console.log(unique);

// 2. Given an array of mixed values (numbers and strings), separate them into two arrays and log both.
const mixeds = ['rone', 9, 8, , 'tanvir', 7, 6, , 'reyad', 25, 4, 3, 'hasan'];
const numbers = [];
const names = [];
for (const mixed of mixeds) {
    if (typeof mixed === 'number') {
        numbers.push(mixed);
    }
    else if (typeof mixed === 'string') {
        names.push(mixed);
    }
}
console.log(numbers);
console.log(names);

// 3. Given an array of numbers, find the largest and smallest value without using Math.
//    max or Math.min directly on the whole array (use a loop).
const numbers = [9, 8, 7, 6, 25, 4, 3, 22, 1, 22, 7, 66, 9, 66];
let largest = numbers[0];
let smallest = numbers[0];
for (const number of numbers) {
    if (number > largest) {
        largest = number;
    }
    if (number <= smallest) {
        smallest = number;
    }
}
console.log(largest);
console.log(smallest);

// 4. Flatten a nested array (array containing arrays) into a single flat array.
//    Expected: [1,2,3,4,5,6] from something like [1,[2,3],[4,[5,6]]]
const nestedArray = [9, 8, 7, 6, [25], 4, 3, [22, 1, [22]], 7, 66, [9, 66]];
const flatArray = [];
for (const item of nestedArray) {
    if (Array.isArray(item)) {
        for (const value of item) {
            if (Array.isArray(value)) {
                for (const val of value) {
                    flatArray.push(val);
                }
            }
            else {
                flatArray.push(value);
            }
        }
    }
    else {
        flatArray.push(item);
    }
}
console.log(flatArray);

// 5. Rotate an array left by one position (first item moves to the end). Log the result.
// Expected: [2,3,4,5,1] from [1,2,3,4,5]
const mainArray = [1, 2, 3, 4, 5];
const first = mainArray.shift();
const rotateArray = [];
for (const number of mainArray) {
    rotateArray.push(number);
}
rotateArray.push(first);
console.log(rotateArray);
