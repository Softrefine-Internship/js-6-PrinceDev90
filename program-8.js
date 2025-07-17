// Write a JavaScript function that fetches data from an API and cancels the request if it takes longer than a specified time.

function fetchWithTimeout(url, timeout = 5000) {
    
  // Create a timeout promise that rejects after the given time
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(`Request timed out after ${timeout}ms`));
    }, timeout);
  });

  return Promise.race([
    fetch(url).then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    }),
    timeoutPromise,
  ]);
}

fetchWithTimeout("https://jsonplaceholder.typicode.com/posts", 3000)
  .then((data) => console.log("Fetched data:", data))
  .catch((err) => console.error("Error:", err.message));
