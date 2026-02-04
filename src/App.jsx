import React from "react";
import { TasksProvider } from "./context/TasksContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilters from "./components/TaskFilters";
import TaskStats from "./components/TaskStats";


function App() {
  return (
    <TasksProvider>
      <div className="app">
        <h1>Task Manager</h1>
        <TaskForm />
        <TaskFilters />
        <TaskStats />
        <TaskList />
      </div>
    </TasksProvider>
  );
}

export default App;
