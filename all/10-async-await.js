// async / await

// async/await is nicer syntax on top of Promises. The rules:
//   - put async before a function so you can use await inside it
//   - await pauses until a promise settles, then hands you the value
//   - wrap it in try/catch to handle errors

// The same fetch as before, now with async/await.
async function getTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await response.json();
    console.log("Fetched todo:", data);
  } catch (err) {
    console.log("Something went wrong:", err.message);
  }
}
getTodo();

// Same result as the promise version, just easier to read:
//   const res = await fetch(url);
//   const data = await res.json();

// With await, a sequence of steps reads like a simple story, with no nesting.
const wait = (ms, msg) =>
  new Promise((resolve) => setTimeout(() => { console.log(msg); resolve(); }, ms));

async function loadEverything() {
  await wait(500, "\nGot the user...");
  await wait(500, "  ...got their posts...");
  await wait(500, "    ...got the comments. Done!");
}
loadEverything();

// Fetching real data and then using array methods on the result.
async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const names = users.map((u) => u.name);
  console.log("\nAll user names:", names);

  const bigCities = users.filter((u) => u.address.city.length > 6);
  console.log("Users in longer-named cities:", bigCities.length);
}
getUsers();

// This is exactly how you'll talk to a backend: await a fetch in React, or
// await a database call like User.findById(id) in Express/Mongoose.
