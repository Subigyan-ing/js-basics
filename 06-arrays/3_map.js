// map — transform each item into a new array

const numbers = [1, 2, 3, 4, 5];

// map transforms each item and gives back a new array of the same length.
console.log("map");
const doubled = numbers.map((num) => num * 2);
console.log("doubled:", doubled);
console.log("original untouched:", numbers); // map leaves the original alone

// map is how you render lists in React, so it's worth getting comfortable with:
//   {users.map((u) => <li key={u.id}>{u.name}</li>)}
