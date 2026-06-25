// Arrow functions — the modern, shorter syntax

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
