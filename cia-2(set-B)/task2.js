// Task 2 - V8, libuv & Async
// Run: node task2.js
// V8 is the JavaScript engine that runs the code.
// libuv helps Node handle asynchronous work like timers and I/O.
console.log("Starting timer...");

setTimeout(() => {
  console.log("Timer finished after 1.5 seconds.");
}, 1500);

console.log("This message appears immediately.");
