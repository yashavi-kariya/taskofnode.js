const express = require("express");
const bodyparser = require("body-parser");

const app = express();
const PORT = 3000;

let todos = [];
let idCounter = 1;

app.post("/todos", (req, res) => {
    const { task } = req.body;
    if (!task) {
        return res.status(400).json({ error: "Task is required" })
    }
    const newtodo = { id: idCounter }
    todos.push(newtodo);
    res.status(200).json(newtodo);
});

app.get("/todos", (req, res) => {
    res.json(todos);
});

app.put("/todos/:id", (req, res) => {
    const todoId = parseInt(req.params.id);
    const { task, completed } = req.body;

    const todo = todos.find((t) => t.id === todoId);
    if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
    }

    if (task !== undefined) todo.task = task;
    if (completed !== undefined) todo.completed = completed;

    res.json(todo);
});

app.delete("/todos/:id", (req, res) => {
    const todoId = parseInt(req.params.id);
    todos = todos.filter((t) => t.id !== todoId);
    res.json({ message: "Todo deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`server run on:${PORT}`)
});

