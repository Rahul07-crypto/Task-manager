import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";
import DeleteAll from "./components/DeleteAll";

function App() {
  // ---------------- STATE ----------------
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // ---------------- ADD TASK ----------------
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  // ---------------- DELETE ONE TASK ----------------
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // ---------------- TOGGLE COMPLETE ----------------
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // ---------------- DELETE ALL ----------------
  const deleteAllTasks = () => {
    if (window.confirm("Delete all tasks?")) {
      setTasks([]);
    }
  };

  // ---------------- FILTER LOGIC ----------------
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  // ---------------- LOAD FROM LOCAL STORAGE ----------------
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // ---------------- SAVE TO LOCAL STORAGE ----------------
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ---------------- UI ----------------
  return (
    <div className="app-container">
      <Header />

      <p>
  Total: {tasks.length} | Completed: {
    tasks.filter(t => t.completed).length
  }
</p>
      <TaskInput addTask={addTask} />

      {/* TASK LIST */}
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

      {/* DELETE ALL BUTTON (ADDED HERE 👇) */}
      <DeleteAll
        deleteAllTasks={deleteAllTasks}
        tasks={tasks}
      />

      {/* FILTER BUTTONS */}
      <FilterButtons setFilter={setFilter} />
    </div>
  );
}

export default App;