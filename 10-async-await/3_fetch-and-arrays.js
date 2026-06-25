// Fetching real data, then using array methods on it

// Fetching real data and then using array methods on the result.
async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  const names = users.map((u) => u.name);
  console.log("All user names:", names);

  const bigCities = users.filter((u) => u.address.city.length > 6);
  console.log("Users in longer-named cities:", bigCities.length);
}
getUsers();

// This is exactly how you'll talk to a backend: await a fetch in React, or
// await a database call like User.findById(id) in Express/Mongoose.
