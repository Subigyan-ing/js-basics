// Promises

// A Promise represents a value that will arrive later. It starts out pending,
// then settles as either fulfilled (resolve) or rejected (reject).

// You'll rarely build one by hand, but here's how it works under the hood.
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  setTimeout(() => {
    if (success) {
      resolve("Data arrived!");
    } else {
      reject("Something went wrong");
    }
  }, 1000);
});

// Consume it with .then() for success and .catch() for errors.
myPromise
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

// Chaining .then() lets dependent steps read top to bottom instead of nesting.
const wait = (ms, message) =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, ms);
  });

wait(500, "\nGot the user...")
  .then(() => wait(500, "  ...got their posts..."))
  .then(() => wait(500, "    ...got the comments. Flat and readable!"));

// fetch() returns a promise, so this is a real example (Node 18+ and browsers).
fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => response.json()) // .json() also returns a promise
  .then((data) => console.log("\nFetched from API:", data))
  .catch((err) => console.log("Fetch failed:", err.message));

// .then() chains work well, but async/await reads even more like plain code.
// That's the next file.
