// Task 8 - Callback
// Run: node task8.js
function checkTimeLeftCallback(seconds, callback) {
  setTimeout(() => {
    const result = seconds > 0 ? `Time left: ${seconds} seconds` : "No time left";
    callback(result);
  }, 1000);
}

checkTimeLeftCallback(3, (result) => {
  console.log(result);
});
