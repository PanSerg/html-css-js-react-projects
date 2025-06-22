const BASE_URL = "http://localhost:3000";

document.getElementById("addBookBtn").addEventListener("click", () => {
  const newBook = {
    title: "Турецкий гамбит",
    author: "Борис Акунин",
    genres: ["Приключения"],
    rating: 9.0,
  };

  const options = {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(newBook),
  };

  fetch("http://localhost:3000/api/todos", options)
    .then((res) => res.json())
    .then(console.log)
    .catch(console.error);
});
