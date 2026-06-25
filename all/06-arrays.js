// Arrays and the methods you'll use most

const numbers = [1, 2, 3, 4, 5];

console.log("length:", numbers.length);
console.log("first:", numbers[0]);
console.log("last:", numbers[numbers.length - 1]);

numbers.push(6); // add to the end
numbers.pop(); // remove from the end
console.log("after push/pop:", numbers);

// forEach just runs your function for each item; it returns nothing.
console.log("\nforEach");
numbers.forEach((num) => console.log("number:", num));

// map transforms each item and gives back a new array of the same length.
console.log("\nmap");
const doubled = numbers.map((num) => num * 2);
console.log("doubled:", doubled);
console.log("original untouched:", numbers); // map leaves the original alone

// filter keeps only the items that pass your test.
console.log("\nfilter");
const evens = numbers.filter((num) => num % 2 === 0);
console.log("evens:", evens);

// find returns the first match, or undefined if there isn't one.
console.log("\nfind");
const firstBig = numbers.find((num) => num > 3);
console.log("first > 3:", firstBig);

// reduce boils the whole array down to a single value, like a sum.
console.log("\nreduce");
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log("sum of all:", total);

// A more realistic example: a list of users, much like data from MongoDB.
const users = [
  { id: 1, name: "Sam", age: 20 },
  { id: 2, name: "Alex", age: 17 },
  { id: 3, name: "Jordan", age: 25 },
];

const names = users.map((u) => u.name);
console.log("\nnames:", names);

const adults = users.filter((u) => u.age >= 18);
console.log("adults:", adults);

const user2 = users.find((u) => u.id === 2);
console.log("user with id 2:", user2);

// map is how you render lists in React, so it's worth getting comfortable with:
//   {users.map((u) => <li key={u.id}>{u.name}</li>)}
