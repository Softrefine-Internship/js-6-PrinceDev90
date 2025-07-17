// Write a JavaScript a function that makes an HTTP GET request and returns a Promise that resolves with the response data.

// Write a JavaScript a function that makes an HTTP GET request and returns a Promise that resolves with the response data.

"use strict";

function fetchData(url) {
  return new Promise(function (resolve, reject) {
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
}

fetchData("https://fakestoreapi.com/products")
  .then((data) => console.log(data))
  .catch(console.error);

async function fetchData2(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}

fetchData2("https://fakestoreapi.com/products")
  .then((data) => console.log(data))
  .catch(console.error);
