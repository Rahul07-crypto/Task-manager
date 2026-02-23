import TaskItem from "./TaskItem";
import { AnimatePresence } from "framer-motion";

function TaskList({ tasks, deleteTask, toggleTask }) {
  // Show message if no tasks exist
  if (tasks.length === 0) {
    return (
      <p style={{ opacity: 0.6, marginTop: "20px" }}>
        No tasks yet 🚀
      </p>
    );
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <AnimatePresence>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default TaskList;