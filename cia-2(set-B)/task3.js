// Task 3 - setInterval Countdown
// Run: node task3.js
// setInterval() repeats code again and again.
// clearInterval() stops the repeated timer.
let count = 5;
const timer = setInterval(() => {
  console.log(count);
  count--;

  if (count < 0) {
    clearInterval(timer);
    console.log("Countdown complete.");
  }
}, 1000);
