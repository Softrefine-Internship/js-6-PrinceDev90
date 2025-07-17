// Write a JavaScript function that fetches data from an API and retries the request a specified number of times if it fails.

async function fetchWithRetry(url, maxRetries = 3, delayMs = 1000) {
  let retryCount = 0;

  while (retryCount < maxRetries) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      retryCount++;

      if (retryCount === maxRetries) {
        throw new Error(
          `Max retries (${maxRetries}) reached. Last error: ${error.message}`
        );
      }

      console.log(`Attempt ${retryCount} failed. Retrying in ${delayMs}ms...`);

      // Waiting
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

const apiUrl = "https://fakestoreapi.com/products/1";

// Try with default retries (3)
fetchWithRetry(apiUrl)
  .then((data) => console.log("Success:", data))
  .catch((error) => console.error("Failed after retries:", error));

// Try with custom retry (5 retries, 2 second delay)
fetchWithRetry("https://fakestoreapi.com/products/45", 5, 3000)
  .then((data) => console.log("Success:", data))
  .catch((error) => console.error("Failed after retries:", error));
