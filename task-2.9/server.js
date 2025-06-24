import express from "express";
import todosRouter from "./todos.js";
import path from "path";

const app = express();
app.use(express.json());
app.use("/api/todos", todosRouter);

app.get("/", (req, res) => {
  res.sendFile(path.resolve("index.html"));
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
