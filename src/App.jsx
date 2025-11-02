import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
const [tasks, setTasks] = useState(() => {
const saved = localStorage.getItem("tasks");
return saved ? JSON.parse(saved) : [];
});
const [input, setInput] = useState("");
const [editId, setEditId] = useState(null);
const [filter, setFilter] = useState("All");

// Save tasks to localStorage whenever tasks change
useEffect(() => {
localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

// Add or update task
const addTask = () => {
if (!input.trim()) return; // ignore empty input
if (editId !== null) {
setTasks(
tasks.map((task) =>
task.id === editId ? { ...task, title: input } : task
)
);
setEditId(null);
} else {
setTasks([...tasks, { id: Date.now(), title: input, completed: false }]);
}
setInput("");
};

// Delete task
const deleteTask = (id) => {
setTasks(tasks.filter((task) => task.id !== id));
};

// Toggle complete/incomplete
const toggleComplete = (id) => {
setTasks(
tasks.map((task) =>
task.id === id ? { ...task, completed: !task.completed } : task
)
);
};

// Edit task
const editTask = (task) => {
setInput(task.title);
setEditId(task.id);
};

// Filter tasks based on selected filter
const filteredTasks = tasks.filter((task) => {
if (filter === "All") return true;
if (filter === "Completed") return task.completed;
if (filter === "Pending") return !task.completed;
return true;
});

return ( <div className="app"> <h1>My To-Do App</h1>


  {/* Input section */}
  <div className="input-section">
    <input
      type="text"
      placeholder="Add a new task..."
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyPress={(e) => e.key === "Enter" && addTask()}
    />
    <button onClick={addTask}>{editId !== null ? "Update" : "Add"}</button>
  </div>

  {/* Filter buttons */}
  <div className="filter">
    <button
      className={filter === "All" ? "active" : ""}
      onClick={() => setFilter("All")}
    >
      All
    </button>
    <button
      className={filter === "Completed" ? "active" : ""}
      onClick={() => setFilter("Completed")}
    >
      Completed
    </button>
    <button
      className={filter === "Pending" ? "active" : ""}
      onClick={() => setFilter("Pending")}
    >
      Pending
    </button>
  </div>

  {/* Task list */}
  <ul className="task-list">
    {filteredTasks.length === 0 && <li className="no-tasks">No tasks found</li>}
    {filteredTasks.map((task) => (
      <li key={task.id} className={task.completed ? "completed" : ""}>
        <span onClick={() => toggleComplete(task.id)}>{task.title}</span>
        <div className="actions">
          <button onClick={() => editTask(task)}>Edit</button>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      </li>
    ))}
  </ul>
</div>


);
}

export default App;
