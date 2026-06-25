// while — repeats as long as a condition is true

// while repeats as long as the condition stays true.
let countdown = 3;
while (countdown > 0) {
  console.log("while countdown:", countdown);
  countdown--; // always move toward the condition becoming false, or it loops forever
}
