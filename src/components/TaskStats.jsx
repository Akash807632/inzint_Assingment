import React from "react";
import { useTasks } from "../hooks/useTasks";

function TaskStats() {
  const { stats } = useTasks();
  const { total, completed, pending } = stats;

  return (
    <div className="stats">
      <span>Total: {total}</span>
      <span>Completed: {completed}</span>
      <span>Pending: {pending}</span>
    </div>
  );
}

export default React.memo(TaskStats);
