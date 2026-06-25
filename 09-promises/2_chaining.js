// Chaining .then() — flat instead of nested

// Chaining .then() lets dependent steps read top to bottom instead of nesting.
const wait = (ms, message) =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, ms);
  });

wait(500, "Got the user...")
  .then(() => wait(500, "  ...got their posts..."))
  .then(() => wait(500, "    ...got the comments. Flat and readable!"));

// Compare this to the nested "callback hell" — same steps, no pyramid.
