const BASE_URL = "http://localhost:3000";

function updateBookById(update, bookId) {
  const options = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(update),
  };

  fetch(`${BASE_URL}/api/todos/${bookId}`, options).then((res) => res.json());
}

updateBookById(
  {
    title: "Левиафан",
  },
  1
);
