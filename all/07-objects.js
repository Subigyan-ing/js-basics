// Objects

const user = {
  name: "Sam",
  age: 25,
  isStudent: true,
  skills: ["JavaScript", "React"],
};

// Two ways to read a property: dot notation, or brackets when the key is dynamic.
console.log(user.name);
console.log(user["age"]);

const key = "isStudent";
console.log(user[key]); // brackets let you use a variable as the key

// Adding, updating, and deleting properties.
user.email = "aSam@gmail.com";
user.age = 26;
delete user.isStudent;
console.log(user);

// Objects can nest, and you reach into them with chained dots.
const post = {
  title: "Learning JS",
  author: {
    name: "Sam",
    id: 1,
  },
};
console.log(post.author.name);

// Destructuring pulls properties out into their own variables.
const { name, age } = user;
console.log("destructured:", name, age);

// You can rename while destructuring.
const { name: userName } = user;
console.log("renamed:", userName);

// Spread (...) copies an object, and you can override fields as you go.
const updatedUser = { ...user, age: 30 };
console.log("original age:", user.age); // unchanged
console.log("updated age:", updatedUser.age);

// Spreading two objects merges them; on a clash, the later one wins.
const defaults = { theme: "light", fontSize: 14 };
const custom = { fontSize: 18 };
const settings = { ...defaults, ...custom };
console.log("merged settings:", settings);

// Objects and arrays nest freely — this is what real API data looks like.
const apiResponse = {
  success: true,
  data: [
    { id: 1, title: "First post" },
    { id: 2, title: "Second post" },
  ],
};
console.log(apiResponse.data[0].title);

// You'll lean on all of this in MERN: a MongoDB document is just an object,
// React props are objects you destructure, and state updates use spread:
//   setUser({ ...user, age: 30 })
