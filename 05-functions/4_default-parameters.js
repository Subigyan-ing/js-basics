// Default parameters

// Default parameters fill in when no argument is passed.
const greetWithDefault = (name = "stranger") => `Hey, ${name}!`;
console.log(greetWithDefault()); // no argument, so name falls back to "stranger"
console.log(greetWithDefault("Jordan")); // argument given, so it's used
