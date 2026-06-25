// var — the old way, and why we avoid it

// var is the old way, and we avoid it because it ignores block scope.
// Notice `leaked` is still readable outside the if block below.
if (true) {
  var leaked = "I escaped the block!";
  let trapped = "I stayed inside the block";
  console.log("inside block:", trapped);
}
console.log("outside block, var leaked:", leaked);
// console.log(trapped); // would throw — trapped only exists inside the block

// var also "hoists": you can even use it before the line it's declared on,
// and instead of an error you just get undefined. Another reason it's confusing.
console.log(hoisted); // undefined (not an error)
var hoisted = "now I have a value";
console.log(hoisted); // "now I have a value"

// Rule of thumb: const by default, let when you must reassign, never var.
// You'll see this all the time in React: const [count, setCount] = useState(0)
