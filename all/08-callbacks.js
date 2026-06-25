// Callbacks

// A callback is simply a function you hand to another function so it can
// "call it back" later.
function processUserInput(callback) {
  const name = "Sam";
  callback(name);
}
processUserInput((name) => {
  console.log("Hello, " + name);
});

// You've already been using callbacks — map, filter and forEach all take one.
[1, 2, 3].forEach((num) => console.log("forEach callback:", num));

// Callbacks really matter for things that take time (timers, network, files).
// JavaScript doesn't wait around — it keeps going and runs your callback later.
console.log("1. Start");

setTimeout(() => {
  console.log("3. This runs last, after 1 second");
}, 1000);

console.log("2. End (this prints before the timeout callback)");

// So the order is 1, 2, then 3 — the timer didn't block anything.

// The downside: when each step depends on the previous one, callbacks start
// nesting deeper and deeper. People call this "callback hell".
setTimeout(() => {
  console.log("\nGot the user...");
  setTimeout(() => {
    console.log("  ...got their posts...");
    setTimeout(() => {
      console.log("    ...got the comments. This nesting is callback hell.");
    }, 500);
  }, 500);
}, 500);

// That pyramid is exactly the pain Promises were invented to fix — next file.
