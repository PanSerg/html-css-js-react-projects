const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

const BASE_URL = path.join(__dirname, "todos.json");

app.use(express.json());
// const cors = require("cors");
// app.use(cors());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// GET
app.get("/api/todos", (req, res) => {
  fs.readFile(BASE_URL, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading tasks");
    res.json(JSON.parse(data));
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// POST
app.post("/api/todos", (req, res) => {
  fs.readFile(BASE_URL, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading tasks");

    let books = JSON.parse(data);
    const newBook = {
      id: Date.now(),
      title: req.body.title,
      author: req.body.author,
      genres: req.body.genres,
      rating: req.body.rating,
    };

    books.push(newBook);

    fs.writeFile(BASE_URL, JSON.stringify(books, null, 2), (err) => {
      if (err) return res.status(500).send("Error reading tasks");
      res.status(201).json(newBook);
    });
  });
});

// PATCH
app.patch("/api/todos/:id", (req, res) => {
  fs.readFile(BASE_URL, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading tasks");

    let books = JSON.parse(data);
    const bookId = Number(req.params.id);

    const index = books.findIndex((book) => book.id === bookId);
    if (index === -1) return res.status(404).send("Book not found");

    books[index] = { ...books[index], ...req.body };

    fs.writeFile(BASE_URL, JSON.stringify(books, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing data");
      res.json(books[index]);
    });
  });
});

// DELETE
app.delete("/api/todos/:id", (req, res) => {
  fs.readFile(BASE_URL, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading data");

    let books = JSON.parse(data);
    const bookId = Number(req.params.id);

    const filteredBooks = books.filter((book) => book.id !== bookId);

    if (books.length === filteredBooks.length) {
      return res.status(404).send("Book not found");
    }

    fs.writeFile(BASE_URL, JSON.stringify(filteredBooks, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing data");
      res.json({ message: "Book deleted", id: bookId });
    });
  });
});
