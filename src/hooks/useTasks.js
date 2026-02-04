import { useMemo } from "react";
import { useTasksContext } from "../context/TasksContext";

export function useTasks() {
  const {
    state: { tasks, filterStatus, searchQuery, filterDate ,filterPriority,filterCompletDate},
    addTask,
    editTask,
    editCompdate,
    deleteTask,
    toggleTask,
    setFilterStatus,
    setFilterDate,
    setFilterPriority,
    setFilterCompleteDate,
    setSearchQuery,
  } = useTasksContext();

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (filterStatus === "completed") {
      result = result.filter(t => t.completed);
    } else if (filterStatus === "pending") {
      result = result.filter(t => !t.completed);
    }

    if(filterPriority){
      if(filterPriority=="HIGH"||filterPriority=="LOW"||filterPriority=="NORMAL"||filterPriority=="low"||filterPriority=="high"||filterPriority=="normal"){
        result = result.filter((t)=>t.priority.toLowerCase() === filterPriority.toLowerCase())
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(q));
    }
    if (filterDate) {
      result = result.filter(t => {
        const taskDate = new Date(t.createdAt);
        const filter = new Date(filterDate);
        return taskDate.toDateString() === filter.toDateString();
      });
    }
    
    return result;
  }, [tasks, filterStatus, searchQuery, filterDate,filterPriority]);

  const stats = useMemo(() => {
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;
    return { total: tasks.length, completed, pending };
  }, [tasks]);

  return {
    tasks,
    filteredTasks,
    stats,
    filterStatus,
    searchQuery,
    filterDate,
    filterPriority,
    addTask,
    editTask,
    editCompdate,
    deleteTask,
    toggleTask,
    setFilterStatus,
    setFilterDate,
    setFilterPriority,
    setSearchQuery,
    setFilterCompleteDate,
    filterCompletDate,

  };
}
