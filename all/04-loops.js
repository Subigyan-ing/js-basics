// Loops

// Classic for loop, when you need a counter. i goes 0, 1, 2, 3, 4.
for (let i = 0; i < 5; i++) {
  console.log("for loop, i =", i);
}

// for...of is the readable one — it hands you the values directly.
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log("for...of:", fruit);
}

// while repeats as long as the condition stays true.
let countdown = 3;
while (countdown > 0) {
  console.log("while countdown:", countdown);
  countdown--;
}

// for...in loops over an object's keys.
const user = { name: "Sam", age: 20, city: "Kathmandu" };
for (const key in user) {
  console.log("for...in:", key, "=", user[key]);
}

// continue skips the current turn; break stops the loop entirely.
for (let i = 0; i < 10; i++) {
  if (i === 3) continue;
  if (i === 6) break;
  console.log("break/continue demo:", i);
}

// For arrays you'll usually reach for .map() / .filter() / .forEach() instead
// of writing these loops by hand — that's the next file.
