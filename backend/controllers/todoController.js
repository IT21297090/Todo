const Todo = require("../models/Todo");

// Create todo
exports.createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    userId: req.user.id
  });

  res.status(201).json(todo);
};

// Get todos
exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ userId: req.user.id });
  res.json(todos);
};

// Update todo
exports.updateTodo = async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(todo);
};

// Delete todo
exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};
