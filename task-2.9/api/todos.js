import { Router } from "express";
import fs from "fs/promises";
import path from "path";

const router = Router();
const filePath = path.resolve("data/todos.json");
// GET
router.get("/", async (req, res) => {
  try {
    const data = await fs.readFile(filePath, "utf8");
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).send("Error reading tasks");
  }
});

// POST
router.post("/", async (req, res) => {
  console.log("POST request received");
  try {
    const data = await fs.readFile(filePath, "utf8");
    const books = JSON.parse(data);

    const newBook = {
      id: Date.now(),
      title: req.body.title,
      author: req.body.author,
      genres: req.body.genres,
      rating: req.body.rating,
    };

    books.push(newBook);

    await fs.writeFile(filePath, JSON.stringify(books, null, 2));
    res.status(201).json(newBook);
  } catch (error) {
    console.error("Error in POST /api/todos:", error);
    res.status(500).send("Failed to add new book");
  }
});

// PATCH
router.patch("/:id", async (req, res) => {
  try {
    const data = await fs.readFile(filePath, "utf8");
    const books = JSON.parse(data);
    const bookId = Number(req.params.id);

    const index = books.findIndex((book) => book.id === bookId);
    if (index === -1) {
      return res.status(404).send("Book not found");
    }

    books[index] = { ...books[index], ...req.body };

    await fs.writeFile(filePath, JSON.stringify(books, null, 2));
    res.json(books[index]);
  } catch (err) {
    console.error("Error in PATCH /api/todos/:id:", err);
    res.status(500).send("Failed to update book");
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const data = await fs.readFile(filePath, "utf8");
    const books = JSON.parse(data);
    const bookId = Number(req.params.id);

    const filteredBooks = books.filter((book) => book.id !== bookId);
    if (books.length === filteredBooks.length) {
      return res.status(404).send("Book not found");
    }

    await fs.writeFile(filePath, JSON.stringify(filteredBooks, null, 2));
    res.json({ message: "Book deleted", id: bookId });
  } catch (error) {
    console.error("Error in DELETE /api/todos/:id:", error);
    res.status(500).send("Failed to delete book");
  }
});

// GET по ID
router.get("/:id", async (req, res) => {
  try {
    const data = await fs.readFile(filePath, "utf8");
    const books = JSON.parse(data);
    const bookId = Number(req.params.id);

    const book = books.find((book) => book.id === bookId);

    if (!book) {
      return res.status(404).send("Book not found");
    }
    res.json(book);
  } catch (err) {
    console.error("Error in GET /api/todos/:id:", err);
    res.status(500).send("Failed to get book");
  }
});

export default router;
