// Write a JavaScript function that fetches data from multiple APIs concurrently and returns a combined result using Promises and 'Promise.all()'.

const urls = [
  "https://fakestoreapi.com/products/1",
  "https://fakestoreapi.com/products/2",
  "https://fakestoreapi.com/products/3",
];

async function fetchAllUrls(urls) {
  try {
    const responses = await Promise.all(
      urls.map(async (url) => {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Failed to fetch ${url}`);
        }
        return await response.json();
      })
    );
    return responses;
  } catch (error) {
    throw error;
  }
}

console.log(fetchAllUrls(urls));

fetchAllUrls(urls)
  .then((results) => {
    results.forEach((data, i) => {
      console.log(`Response ${i + 1}:`, data);
    });
  })
  .catch(console.error);
