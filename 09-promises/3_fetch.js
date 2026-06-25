// fetch() — a real Promise you'll use constantly

// fetch() returns a promise, so this is a real example (Node 18+ and browsers).
fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => response.json()) // .json() also returns a promise
  .then((data) => console.log("Fetched from API:", data))
  .catch((err) => console.log("Fetch failed:", err.message));

// .then() chains work well, but async/await reads even more like plain code.
// That's the next section.
