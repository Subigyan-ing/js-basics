// Array basics — length, indexing, push, pop

const numbers = [1, 2, 3, 4, 5];

console.log("length:", numbers.length);
console.log("first:", numbers[0]);
console.log("last:", numbers[numbers.length - 1]);

numbers.push(6); // add to the end
console.log("after push:", numbers);

numbers.pop(); // remove from the end
console.log("after pop:", numbers);
