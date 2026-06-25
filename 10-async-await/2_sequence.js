// Awaiting steps in sequence

// With await, a sequence of steps reads like a simple story, with no nesting.
const wait = (ms, msg) =>
  new Promise((resolve) => setTimeout(() => { console.log(msg); resolve(); }, ms));

async function loadEverything() {
  await wait(500, "Got the user...");
  await wait(500, "  ...got their posts...");
  await wait(500, "    ...got the comments. Done!");
}
loadEverything();

// Each await pauses until that step finishes before moving to the next line.
