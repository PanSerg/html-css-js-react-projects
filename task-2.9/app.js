fetch("/api/todos")
  .then((res) => res.json())
  .then((data) => {
    console.log("List of tasks:", data);
  })
  .catch((err) => {
    console.log("Error when receiving tasks:", err);
  });
