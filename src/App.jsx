import { useState } from "react";
import "./App.css";
import TaskItem from "./TaskItem";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React fundamentals", completed: true },
    { id: 2, text: "Build a task tracker app", completed: false },
    { id: 3, text: "Set up deployment pipeline", completed: true },
    { id: 4, text: "Add responsive CSS styling", completed: false },
    { id: 5, text: "Deploy to production", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const remaining = total - completed;

  return (
    <div className="app">
      <div className="task-card">
        <h1>Task Tracker</h1>
        <div className="task-stats">
          <span>{total} Total Tasks</span>
          <span>{completed} Completed</span>
          <span>{remaining} Remaining</span>
        </div>

        <div className="add-task">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask} className="add-btn">
            Add Task
          </button>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
