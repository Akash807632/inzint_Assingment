import React from "react";
import { useTasks } from "../hooks/useTasks";
import TaskItem from "./TaskItem";

function TaskList() {
  const { filteredTasks } = useTasks();

  if (!filteredTasks.length) {
    return <p className="empty">No tasks found.</p>;
  }

  return (
    <ul className="task-list">
      {filteredTasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default React.memo(TaskList);
