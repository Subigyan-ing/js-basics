// Data types: primitive vs non-primitive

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

// Objects and arrays are non-primitive: they hold collections of values.
const user = { name: "Sam", age: 20 };
const colors = ["red", "green", "blue"];

console.log(user);
console.log(colors);

// The idea worth slowing down on: value vs reference.

// Primitives are copied by value, so the copy is independent.
let a = 5;
let b = a;
b = 10;
console.log("a =", a, "| b =", b); // a is still 5

// Objects and arrays are copied by reference — both names point at the
// same thing, so changing one changes the other.
const obj1 = { name: "Sam" };
const obj2 = obj1;
obj2.name = "Alex";
console.log("obj1.name =", obj1.name); // also "Alex"

// Same surprise with arrays:
const list1 = [1, 2, 3];
const list2 = list1;
list2.push(4);
console.log("list1 =", list1); // [1, 2, 3, 4]

// To get a real, independent copy, spread it into a new object or array.
const safeCopy = { ...obj1 };
safeCopy.name = "Jordan";
console.log("obj1.name =", obj1.name, "| safeCopy.name =", safeCopy.name);

// This matters a lot in React: you make a new object/array instead of
// mutating the old one, otherwise React won't notice the change.
