// Creating a Promise, and consuming it with .then() / .catch()

// A Promise represents a value that will arrive later. It starts out pending,
// then settles as either fulfilled (resolve) or rejected (reject).

// You'll rarely build one by hand, but here's how it works under the hood.
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  setTimeout(() => {
    if (success) {
      resolve("Data arrived!");
    } else {
      reject("Something went wrong");
    }
  }, 1000);
});

// Consume it with .then() for success and .catch() for errors.
myPromise
  .then((result) => console.log(result))
  .catch((error) => console.log(error));
