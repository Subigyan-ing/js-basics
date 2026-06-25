// reduce — boil the whole array down to one value

const numbers = [1, 2, 3, 4, 5];

// reduce boils the whole array down to a single value, like a sum.
console.log("reduce");
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log("sum of all:", total);
// sum starts at 0 (the second argument) and adds each num to it in turn.
