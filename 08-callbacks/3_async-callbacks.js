// Callbacks for things that take time

// Callbacks really matter for things that take time (timers, network, files).
// JavaScript doesn't wait around — it keeps going and runs your callback later.
console.log("1. Start");

setTimeout(() => {
  console.log("3. This runs last, after 1 second");
}, 1000);

console.log("2. End (this prints before the timeout callback)");

// So the order is 1, 2, then 3 — the timer didn't block anything.
