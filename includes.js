const numbers = [12, 33, 41, 40, 91];
const numbers2 = [22, 99];
const players = ['abul', 'Babul', 'cabul', 'dabul', 'kabul'];

const hasItem = numbers.includes(600);
console.log(hasItem);

if (numbers.includes(91)) {
    console.log('98 has');
}

if (players.includes('babul')) {
    console.log('babul is here');
}

const allNumbers = numbers.concat(numbers2);
console.log(allNumbers);

const numbs = [1, 2, 3, 5];
console.log(numbs);
const joined = numbs.join('-')
console.log(joined);

const position = numbs.indexOf(3);
console.log(position); 

console.log(Array.isArray(numbs));