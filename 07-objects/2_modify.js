// Adding, updating, and deleting properties

const user = {
  name: "Sam",
  age: 25,
  isStudent: true,
  skills: ["JavaScript", "React"],
};

// Adding, updating, and deleting properties.
user.email = "asam@gmail.com"; // add a new property
user.age = 26; // update an existing one
delete user.isStudent; // remove one
console.log(user);
