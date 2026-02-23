function DeleteAll({ deleteAllTasks, tasks }) {
  if (tasks.length === 0) return null;

  return (
    <button className="delete-all" onClick={deleteAllTasks}>
      Delete All Tasks 🗑
    </button>
  );
}

export default DeleteAll;