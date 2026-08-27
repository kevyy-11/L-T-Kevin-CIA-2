// Task 13 - Event Loop & Job Queue
// Run: node task13.js
// Prediction: 1. Synchronous, 2. Promise, 3. setTimeout
console.log("1. Synchronous");

Promise.resolve().then(() => {
  console.log("2. Promise");
});

setTimeout(() => {
  console.log("3. setTimeout");
}, 0);

// Confirmed order: Synchronous -> Promise -> setTimeout
