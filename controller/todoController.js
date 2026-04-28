const TodoModel = require("../model/toDoModel");

exports.getTodos = (req, res) => {
  res.json(TodoModel.getAll());
};

exports.addTodo = (req, res) => {
  const { task } = req.body;
  const todo = TodoModel.add(task);
  res.json(todo);
};

exports.deleteTodo = (req, res) => {
  TodoModel.delete(req.params.id);
  res.sendStatus(200);
};