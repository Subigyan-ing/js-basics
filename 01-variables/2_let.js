// let — use it only when the value needs to change

// Reach for let only when the value genuinely needs to change.
let count = 0;
console.log("count starts at:", count);
count = 10;
count = count + 1;
console.log("count is now:", count);

// Unlike const, reassigning a let is perfectly fine — that's the whole point.
