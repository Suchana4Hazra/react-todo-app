import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  let [todos, setTodos] = useState([{ task: "Sample task", id: uuidv4(), isDone: false }]);
  let [newTask, setNewTask] = useState("");
  let [darkMode, setDarkMode] = useState(false); 

  let addNewTask = () => {
    if (newTask.trim() === "") return;
    setTodos((prevTodos) => [...prevTodos, { task: newTask, id: uuidv4(), isDone: false }]);
    setNewTask("");
  };

  let updateTodoValue = (event) => setNewTask(event.target.value);

  let deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  let markAsDone = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: true } : todo
      )
    );
  };

  let markAllAsDone = () => {
    setTodos(todos.map((todo) => ({ ...todo, isDone: true })));
  };

  return (
    <div className={`container my-5 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`} style={{ minHeight: "100vh", borderRadius: "12px" }}>
      {/* Navbar */}
      <nav className={`navbar mb-4 ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"} shadow`}>
        <div className="container-fluid">
          <h3 className="navbar-brand">📝 Todo App</h3>
          <button
            className={`btn ${darkMode ? "btn-light" : "btn-dark"}`}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </nav>

      {/* Card */}
      <div className={`card shadow-lg ${darkMode ? "bg-secondary text-light" : "bg-white text-dark"}`}>
        <div className="card-body">
          <h1 className="text-center mb-4">Your Tasks</h1>

          {/* Input + Button */}
          <div className="input-group mb-3">
            <input
              type="text"
              placeholder="Enter task"
              value={newTask}
              onChange={updateTodoValue}
              className="form-control"
            />
            <button className="btn btn-success" onClick={addNewTask}>
              Add Task
            </button>
          </div>

          {/* Todo List */}
          <ul className="list-group">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`list-group-item d-flex justify-content-between align-items-center ${
                  todo.isDone ? "text-decoration-line-through text-muted" : ""
                } ${darkMode ? "bg-dark text-light" : ""}`}
              >
                {todo.task}
                <div>
                  <button
                    className="btn btn-sm btn-danger me-2"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => markAsDone(todo.id)}
                  >
                    Done
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Footer Button */}
          {todos.length > 0 && (
            <div className="text-center mt-3">
              <button className="btn btn-warning" onClick={markAllAsDone}>
                Mark All As Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
