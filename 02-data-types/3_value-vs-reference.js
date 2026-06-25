// Value vs reference — the idea worth slowing down on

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
