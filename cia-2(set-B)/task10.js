// Task 10 - Promise
// Run: node task10.js
function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    if (seconds < 0) {
      reject("Invalid value: negative seconds");
      return;
    }

    setTimeout(() => {
      resolve(`Time left: ${seconds} seconds`);
    }, 1000);
  });
}

checkTimeLeftPromise(5)
  .then((result) => console.log(result))
  .catch((error) => console.log("Error:", error));

checkTimeLeftPromise(-5)
  .then((result) => console.log(result))
  .catch((error) => console.log("Error:", error));
