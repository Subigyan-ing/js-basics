// break and continue

// continue skips the current turn; break stops the loop entirely.
for (let i = 0; i < 10; i++) {
  if (i === 3) continue; // skip just this turn (3 is never printed)
  if (i === 6) break; // stop the loop completely (6, 7, 8, 9 never happen)
  console.log("break/continue demo:", i);
}

// For arrays you'll usually reach for .map() / .filter() / .forEach() instead
// of writing these loops by hand — that's the next section.
