// Write a JavaScript program that implements a function that performs a series of asynchronous operations in sequence using 'async/await'.

// note: here async operations refers to async functions. your task is to write multiple async functions using promises and call them in sequence in a function using async/await

function asyncTask1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Task 1 completed");
      resolve("Result 1");
    }, 1000);
  });
}

function asyncTask2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Task 2 completed");
      resolve("Result 2");
    }, 1000);
  });
}

function asyncTask3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Task 3 completed");
      resolve("Result 3");
    }, 1000);
  });
}

async function runTasksInSequence() {
  try {
    const result1 = await asyncTask1();
    const result2 = await asyncTask2();
    const result3 = await asyncTask3();

    console.log("All tasks completed!");
    console.log("Final result:", result3);
  } catch (error) {
    console.error("Error during tasks:", error);
  }
}

runTasksInSequence();
