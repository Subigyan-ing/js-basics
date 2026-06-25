// for...of — the readable loop for arrays

// for...of is the readable one — it hands you the values directly.
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log("for...of:", fruit);
}

// Notice there's no counter and no fruits[i] — you just get each value.
