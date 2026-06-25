// for...in — loops over an object's keys

// for...in loops over an object's keys.
const user = { name: "Sam", age: 20, city: "Kathmandu" };
for (const key in user) {
  console.log("for...in:", key, "=", user[key]);
}

// key is each property name ("name", "age", "city"); user[key] reads its value.
