// find — get the first matching item

const numbers = [1, 2, 3, 4, 5];

// find returns the first match, or undefined if there isn't one.
console.log("find");
const firstBig = numbers.find((num) => num > 3);
console.log("first > 3:", firstBig);
