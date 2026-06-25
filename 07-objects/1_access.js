// Reading properties from an object

const user = {
  name: "Sam",
  age: 25,
  isStudent: true,
  skills: ["JavaScript", "React"],
};

// Two ways to read a property: dot notation, or brackets when the key is dynamic.
console.log(user.name);
const agekeyName = "age";
console.log(user[agekeyName]);

const key = "isStudent";
console.log(user[key]); // brackets let you use a variable as the key
