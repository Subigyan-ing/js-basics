// Spread with objects — copy, override, and merge

const user = {
  name: "Sam",
  age: 25,
  isStudent: true,
  skills: ["JavaScript", "React"],
};

// Spread (...) copies an object, and you can override fields as you go.
const updatedUser = { ...user, age: 30 };
console.log("original age:", user.age); // unchanged
console.log("updated age:", updatedUser.age);

// Spreading two objects merges them; on a clash, the later one wins.
const defaults = { theme: "light", fontSize: 14 };
const custom = { fontSize: 18 };
const settings = { ...defaults, ...custom };
console.log("merged settings:", settings);

// React state updates use spread:  setUser({ ...user, age: 30 })
