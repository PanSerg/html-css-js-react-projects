import express from "express";
import todosRouter from "./api/todos.js";

const app = express();
app.use(express.json());
app.use("/api/todos", todosRouter);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
