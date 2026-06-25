// Operators and conditionals

// Arithmetic. The % (remainder) is handy for things like "is this even?".
console.log(7 + 3, 7 - 3, 7 * 3, 7 / 3, 7 % 3);











// Always compare with === . It checks both value and type.
console.log(5 === 5); // true
console.log(5 === "5"); // false, different types
console.log(5 == "5"); // true, but == quietly converts types — avoid it
console.log(5 !== 3); // true













// Logical operators.
console.log(true && false); // and
console.log(true || false); // or
console.log(!true); // not















// Falsy values are: false, 0, "", null, undefined, NaN. Everything else is truthy.
if ("") {
  console.log("won't run, empty string is falsy");
} else {
  console.log("empty string is falsy");
}
if ("hello") console.log("non-empty string is truthy");

const score = 75;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 60) {
  console.log("Grade: B");
} else {
  console.log("Grade: F");
}

// A ternary is a one-line if/else. You'll write these all the time in React,
// e.g. {isLoggedIn ? <Dashboard /> : <Login />}
const age = 20;
const canVote = age >= 18 ? "Yes" : "No";
console.log("Can vote?", canVote);
