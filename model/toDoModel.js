let todos = [];

class TodoModel {
  static getAll() {
    return todos;
  }

  static add(task) {
    const newTodo = { id: Date.now(), task };
    todos.push(newTodo);
    return newTodo;
  }

  static delete(id) {
    todos = todos.filter(t => t.id != id);
  }
}

module.exports = TodoModel;