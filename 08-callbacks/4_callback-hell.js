// Callback hell

// The downside: when each step depends on the previous one, callbacks start
// nesting deeper and deeper. People call this "callback hell".
setTimeout(() => {
  console.log("Got the user...");
  setTimeout(() => {
    console.log("  ...got their posts...");
    setTimeout(() => {
      console.log("    ...got the comments. This nesting is callback hell.");
    }, 500);
  }, 500);
}, 500);

// That pyramid is exactly the pain Promises were invented to fix — next section.
