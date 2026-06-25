// Putting it together on realistic data

// A more realistic example: a list of users, much like data from MongoDB.
const users = [
  { id: 1, name: "Sam", age: 20 },
  { id: 2, name: "Alex", age: 17 },
  { id: 3, name: "Jordan", age: 25 },
];

const names = users.map((u) => u.name);
console.log("names:", names);

const adults = users.filter((u) => u.age >= 18);
console.log("adults:", adults);

const user2 = users.find((u) => u.id === 2);
console.log("user with id 2:", user2);

// map is how you render lists in React, so it's worth getting comfortable with:
//   {users.map((u) => <li key={u.id}>{u.name}</li>)}
