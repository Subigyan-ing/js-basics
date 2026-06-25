// Parameter vs argument

// Parameter vs argument — people mix these up.
// The parameter is the placeholder in the definition; the argument is the
// real value you pass when you call it.
//   function greet(name) {}  ->  name is the parameter
//   greet("Sam")             ->  "Sam" is the argument
function introduce(firstName, age) { // firstName and age are parameters
  return `${firstName} is ${age}`;
}
console.log(introduce("Sam", 20)); // "Sam" and 20 are the arguments
