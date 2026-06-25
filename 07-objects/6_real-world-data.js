// What real API data looks like

// Objects and arrays nest freely — this is what real API data looks like.
const apiResponse = {
  success: true,
  data: [
    { id: 1, title: "First post" },
    { id: 2, title: "Second post" },
  ],
};
console.log(apiResponse.data[0].title); // reach in: response -> data -> first item -> title

// You'll lean on all of this in MERN: a MongoDB document is just an object,
// React props are objects you destructure, and state updates use spread:
//   setUser({ ...user, age: 30 })
