// Functions

// A function declaration.
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Sam"));

// Parameter vs argument — people mix these up.
// The parameter is the placeholder in the definition; the argument is the
// real value you pass when you call it.
//   function greet(name) {}  ->  name is the parameter
//   greet("Sam")             ->  "Sam" is the argument
function introduce(firstName, age) {
  // firstName and age are parameters
  return `${firstName} is ${age}`;
}
console.log(introduce("Sam", 20)); // "Sam" and 20 are the arguments

// The same idea as an arrow function — the modern, shorter syntax.
const greetArrow = (name) => {
  return "Hi, " + name + "!";
};
console.log(greetArrow("Alex"));

// If the body is a single expression, you can drop the braces and the return.
const square = (n) => n * n;
console.log("square(5) =", square(5));

const add = (a, b) => a + b;
console.log("add(2, 3) =", add(2, 3));

// Default parameters fill in when no argument is passed.
const greetWithDefault = (name = "stranger") => `Hey, ${name}!`;
console.log(greetWithDefault());
console.log(greetWithDefault("Jordan"));

// Template literals (backticks) are cleaner than gluing strings with +.
const user = "Sam";
const age = 25;
console.log(`${user} is ${age} years old.`);

// Functions can even take other functions as arguments — that's a callback,
// which we'll dig into shortly.
const doTwice = (fn) => {
  fn();
  fn();
};
doTwice(() => console.log("running!"));

// Worth remembering: every React component is a function that returns UI,
// and every Express route handler is a function (req, res) => {}.
