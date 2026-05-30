const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const fs = require("fs");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

app.use(cors());
app.use(express.json());

const DATA_FILE = "./data.json";

function readTasks() {
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

function saveTasks(tasks) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// GET
app.get("/tasks", (req, res) => {
    res.json(readTasks());
});

// POST
app.post("/tasks", (req, res) => {

    const tasks = readTasks();

    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    };

    tasks.push(newTask);

    saveTasks(tasks);

    io.emit("taskAdded", newTask);

    res.status(201).json(newTask);
});

// PUT
app.put("/tasks/:id", (req, res) => {

    const tasks = readTasks();

    const id = parseInt(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "No encontrada" });
    }

    tasks[index] = {
        ...tasks[index],
        ...req.body
    };

    saveTasks(tasks);

    io.emit("taskUpdated", tasks[index]);

    res.json(tasks[index]);
});

// DELETE
app.delete("/tasks/:id", (req, res) => {

    const tasks = readTasks();

    const id = parseInt(req.params.id);

    const updatedTasks = tasks.filter(t => t.id !== id);

    saveTasks(updatedTasks);

    io.emit("taskDeleted", id);

    res.json({ message: "Tarea eliminada" });
});

io.on("connection", socket => {
    console.log("Cliente conectado");
});

server.listen(3000, () => {
    console.log("Servidor ejecutándose en puerto 3000");
});