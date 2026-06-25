// if / else if / else

// Falsy values are: false, 0, "", null, undefined, NaN. Everything else is truthy.
if (true) {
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
