// Write a JavaScript program to implement a function that executes a given function repeatedly at a fixed interval using 'setInterval()'.

function repeatFunction(fn, interval) {
  setInterval(fn, interval);
}

function hello() {
  console.log("Hello! " + new Date().toLocaleTimeString());
}

repeatFunction(hello, 1000);
