// Destructuring — pull properties into their own variables

const user = {
  name: "Sam",
  age: 25,
  isStudent: true,
  skills: ["JavaScript", "React"],
};

// Destructuring pulls properties out into their own variables.
const { name, age } = user;
console.log("destructured:", name, age);

// You can rename while destructuring.
const { name: userName } = user;
console.log("renamed:", userName);
