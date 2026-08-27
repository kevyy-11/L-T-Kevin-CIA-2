// Task 9 - Timers
// Run: node task9.js
let seconds = 3;
const timer = setInterval(() => {
  console.log("Remaining:", seconds);

  if (seconds === 0) {
    clearInterval(timer);
    return;
  }

  seconds--;
}, 1000);

setTimeout(() => {
  console.log("Time's up!");
}, 4000);
