// Spread (...) — making a real, independent copy

// Same object as in value-vs-reference.js: copying it with = would only make
// another name for the same object. Spread gives us a genuine separate copy.
const obj1 = { name: "Sam" };

// To get a real, independent copy, spread it into a new object or array.
const safeCopy = { ...obj1 };
safeCopy.name = "Jordan";
console.log("obj1.name =", obj1.name, "| safeCopy.name =", safeCopy.name);

// This matters a lot in React: you make a new object/array instead of
// mutating the old one, otherwise React won't notice the change.
