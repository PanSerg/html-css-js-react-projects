const BASE_URL = "http://localhost:3000";

function updateBookById(update, bookId) {
  const options = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(update),
  };

  fetch(`${BASE_URL}/api/todos/${bookId}`, options)
    .then((res) => {
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      return res.json();
    })
    .then((data) => console.log("Updated:", data))
    .catch((err) => console.error("Update error:", err.message));
}

updateBookById(
  {
    title: "Утраченный символ",
  },
  1
);
