// Functions as arguments

// Functions can even take other functions as arguments — that's a callback,
// which we'll dig into shortly.
const doTwice = (fn) => {
  fn();
  fn();
};
doTwice(() => console.log("running!"));

// Worth remembering: every React component is a function that returns UI,
// and every Express route handler is a function (req, res) => {}.
