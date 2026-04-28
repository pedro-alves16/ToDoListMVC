const express = require("express");
const router = express.Router();
const controller = require("../controller/todoController");

router.get("/todos", controller.getTodos);
router.post("/todos", controller.addTodo);
router.delete("/todos/:id", controller.deleteTodo);

module.exports = router;