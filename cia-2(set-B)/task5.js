// Task 5 - process.argv & process.stdin
// Run: node task5.js 10
const totalSeconds = Number(process.argv[2] || 5);

if (isNaN(totalSeconds) || totalSeconds < 0) {
  console.log("Please enter a valid non-negative number.");
  process.exit(1);
}

let remaining = totalSeconds;
console.log("Type 'cancel' to stop the countdown.");

const timer = setInterval(() => {
  if (remaining <= 0) {
    clearInterval(timer);
    console.log("Countdown finished.");
    process.stdin.pause();
    return;
  }

  console.log("Remaining:", remaining);
  remaining--;
}, 1000);

process.stdin.on("data", (data) => {
  const input = data.toString().trim().toLowerCase();

  if (input === "cancel") {
    clearInterval(timer);
    console.log("Countdown cancelled.");
    process.stdin.pause();
  }
});
