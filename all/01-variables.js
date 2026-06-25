// Variables: let, const, var

// const is our default. Once set, it can't be reassigned.
const name = "Sam";
console.log("name is:", name);

// when you try to reassign a const: check what error you get in the console
// name = "someone else";

// Reach for let only when the value genuinely needs to change.
let count = 0;
console.log("count starts at:", count);
count = count + 1;
count = count + 1;
console.log("count is now:", count);

// var is the old way, and we avoid it because it ignores block scope.
// Notice `leaked` is still readable outside the if block below.
if (true) {
  var leaked = "I escaped the block!";
  let trapped = "I stayed inside the block";
  console.log("inside block:", trapped);
}
console.log("outside block, var leaked:", leaked);
// console.log(trapped); // would throw — trapped only exists inside the block

// Rule of thumb: const by default, let when you must reassign, never var.
// You'll see this all the time in React: const [count, setCount] = useState(0)
