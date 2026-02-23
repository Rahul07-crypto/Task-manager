import { useState, useRef, useEffect } from "react";

function TaskInput({ addTask }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  // focus input on load
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleAdd = () => {
    if (text.trim() === "") return;

    addTask(text);
    setText("");
    inputRef.current.focus();
  };

  return (
    <div className="input-group">
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAdd();
        }}
      />

      <button className="primary-btn" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default TaskInput;