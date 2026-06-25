// async / await basics

// async/await is nicer syntax on top of Promises. The rules:
//   - put async before a function so you can use await inside it
//   - await pauses until a promise settles, then hands you the value
//   - wrap it in try/catch to handle errors

// The same fetch as before, now with async/await.
async function getTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await response.json();
    console.log("Fetched todo:", data);
  } catch (err) {
    console.log("Something went wrong:", err.message);
  }
}
getTodo();

// Same result as the promise version, just easier to read:
//   const res = await fetch(url);
//   const data = await res.json();
