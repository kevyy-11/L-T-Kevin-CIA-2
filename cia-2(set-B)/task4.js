// Task 4 - Node REPL & Date
// Run: node task4.js
// REPL example:
// node
// > const start = new Date();
// > const end = new Date(start.getTime() + 5000);
// > (end - start) / 1000;
const start = new Date("2026-08-27T10:00:00");
const end = new Date("2026-08-27T10:00:30");
const seconds = (end - start) / 1000;

console.log("Seconds between dates:", seconds);
