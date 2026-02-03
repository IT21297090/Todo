const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todo");

const app = express();

app.use(cors());
app.use(express.json());

// postman use the middleware to parse json bodies - path todo-postman name is todo
app.use("/api/auth", authRoutes);
app.use("/api/todo", todoRoutes);

module.exports = app;
