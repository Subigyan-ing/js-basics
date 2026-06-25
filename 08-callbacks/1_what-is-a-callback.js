// What is a callback?

// A callback is simply a function you hand to another function so it can
// "call it back" later.
function processUserInput(callback) {
  const name = "Sam";
  callback(name);
}
const mycallback = (name) => {
  console.log("Hello, " + name);
};
processUserInput(mycallback);
