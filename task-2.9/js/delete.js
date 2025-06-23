const BASE_URL = "http://localhost:3000";

function removeBook(bookId) {
  const options = {
    method: "DELETE",
  };

  return fetch(`${BASE_URL}/api/todos/${bookId}`, options)
    .then(async (res) => {
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Error ${res.status}: ${text}`);
      }
      return res.json();
    })
    .then((data) => {
      console.log("Delete", data);
    })
    .catch((err) => {
      console.error("Error during deletion:", err.message);
    });
}

removeBook(1750627354037);
