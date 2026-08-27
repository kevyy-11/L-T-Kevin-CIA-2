// Task 11 - Async/Await
// Run: node task11.js
async function runCountdownAsync(seconds) {
  try {
    if (seconds < 0) {
      throw new Error("Negative seconds are not allowed.");
    }

    for (let i = seconds; i >= 0; i--) {
      console.log(i);
      if (i === 0) break;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    console.log("Countdown finished.");
  } catch (error) {
    console.log("Catch block:", error.message);
  }
}

runCountdownAsync(-5);
