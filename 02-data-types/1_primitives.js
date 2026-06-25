// Primitives — simple, single values

// Primitives are simple, single values.
const myString = "hello";
const myNumber = 42; // no separate int/float in JS, just number
const myBoolean = true;
const nothing = null; // an intentional "empty"
let notAssigned; // declared but never given a value, so it's undefined

console.log(typeof myString); // "string"
console.log(typeof myNumber); // "number"
console.log(typeof myBoolean); // "boolean"
console.log(typeof notAssigned); // "undefined"
console.log(typeof nothing); // "object" — a long-standing JS quirk, just memorize it
