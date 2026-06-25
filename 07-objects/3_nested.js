// Nested objects

// Objects can nest, and you reach into them with chained dots.
const post = {
  title: "Learning JS",
  author: {
    name: "Sam",
    id: 1,
  },
};
console.log(post.author.name); // step in one dot at a time: post -> author -> name
