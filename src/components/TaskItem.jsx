import React, { useState, useCallback } from "react";
import { useTasks } from "../hooks/useTasks";
import TaskForm from "./TaskForm";

function TaskItem({ task }) {
  const { deleteTask, toggleTask,editCompdate } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const handleToggle = useCallback(() => {
    // let currenttime = checkcom();
    // editCompdate(task.id,currenttime)
    toggleTask(task.id);
    
  }, [toggleTask, task.id]);

 
 const complteDp = ()=>{
    if(task.completeDate != null){
        return true;
    }
    else {
        return false;
    }
  }
  const handleDelete = useCallback(() => {
    deleteTask(task.id);
  }, [deleteTask, task.id]);

  const handleEditFinish = useCallback(() => {
    setIsEditing(false);
  }, []);

  if (isEditing) {
    return (
      <li className="task-item editing">
        <TaskForm
          editTaskId={task.id}
          initialTitle={task.title}
          onFinish={handleEditFinish}
        />
        <button onClick={() => setIsEditing(false)}>Cancel</button>
      </li>
    );
  }

  return (
    <li className="task-item">
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
        />
        <span className={task.completed ? "completed" : ""}>{task.title}</span>
        <br />
        <span className={task.completed ? "completed" : ""}>{task.priority}</span>
        <br />
        <small>Created at: {new Date(task.createdAt).toLocaleString()}</small>
        <br />
        <div>
            {complteDp?<div>
                <small>completeAT:{task.completeDate}</small>

            </div>:<div>
                <small>There is no date</small>

                </div>}
        </div>
      </label>
      <div className="actions">
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </li>
  );
}

export default React.memo(TaskItem);
