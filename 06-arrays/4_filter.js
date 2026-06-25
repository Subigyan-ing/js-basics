// filter — keep only the items that pass a test

const numbers = [1, 2, 3, 4, 5];

// filter keeps only the items that pass your test.
console.log("filter");
const evens = numbers.filter((num) => num % 2 === 0);
console.log("evens:", evens);
