const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

const BASE_URL = path.join(__dirname, "todos.json");

app.use(express.json());
app.use(express.static("public"));

app.get("/api/todos", (req, res) => {
  fs.readFile(BASE_URL, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading tasks");
    res.json(JSON.parse(data));
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
