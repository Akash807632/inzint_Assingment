import React, { useState, useEffect, useRef } from "react";
import { useTasks } from "../hooks/useTasks";

function TaskForm({ editTaskId = null, initialTitle = "", onFinish }) {
  const { addTask, editTask } = useTasks();
  const [title, setTitle] = useState(initialTitle);
  const [priority, setPriority] = useState("");
  const inputRef = useRef(null);
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    
  }, []);

  useEffect(() => {
    setTitle(initialTitle);
  }, [initialTitle]);

 const handleSubmit = e => {
  e.preventDefault();
  const trimmedTitle = title.trim();
  const trimmedPriority = priority.trim();

  if (!trimmedTitle) return;
  if (!trimmedPriority) return;

  if (editTaskId) {
    editTask(editTaskId, trimmedTitle, trimmedPriority);
  } else {
    addTask(trimmedTitle, trimmedPriority);
  }

  setTitle("");
  setPriority("");
  if (onFinish) onFinish();
};


  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        ref={inputRef}
        type="text"
        value={title}
        placeholder={editTaskId ? "Edit task..." : "Add new task..."}
        onChange={e => setTitle(e.target.value)}
      />
      <input type="text" 
      value={priority}
      placeholder={editTaskId? "Edit priority": "add priority"}
      onChange={e => setPriority(e.target.value)}/>
      <button type="submit">{editTaskId ? "Update" : "Add"}</button>
    </form>
  );
}

export default React.memo(TaskForm);
