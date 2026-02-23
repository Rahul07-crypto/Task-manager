import { motion } from "framer-motion";

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <motion.div
      className="task-item"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.25 }}
    >
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <span className={task.completed ? "completed" : ""}>
          {task.text}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        🗑
      </button>
    </motion.div>
  );
}

export default TaskItem;