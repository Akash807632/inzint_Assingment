import React, { createContext, useReducer, useContext, useMemo, useCallback, act } from "react";

const TasksContext = createContext();

const initialState = {
  tasks: [],
  filterStatus: "all",
  filterDate: null,
  searchQuery: "",
  filterPriority: "all",
  filterCompleteDate: null
};

function tasksReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask = {
        id: Date.now().toString(),
        title: action.payload.title,
        completed: false,
        priority: action.payload.priority,
        createdAt: new Date(),
        completeDate: null
      };
      return { ...state, tasks: [...state.tasks, newTask] };
    }
    case "EDIT_TASK": {
      const { id, title, priority } = action.payload;
      return {
        ...state,
        tasks: state.tasks.map(t => (t.id === id ? { ...t, title, priority } : t))
      };
    }
    case "EDIT_COMPLETE_DATE":
      {
        const { id, completeDate } = action.payload;
        return {
          ...state,
          tasks: state.tasks.map(t =>
            t.id === id ? { ...t, completeDate } : t
          )
        }
      }
    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload.id)
      };
    }
     case "TOGGLE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map(t => {
          if (t.id === action.payload.id) {
            const isCompleting = !t.completed;
            return {
              ...t,
              completed: !t.completed,
              completeDate: isCompleting ? new Date().toISOString() : null  
            };
          }
          return t;
        })
      };
    }
    case "SET_FILTER_STATUS": {
      return { ...state, filterStatus: action.payload.status };
    }
    case "SET_FILTER_DATE": {
      return { ...state, filterDate: action.payload.date };
    }
    case "SET_FILTER_PRIORITY": {
      return { ...state, filterPriority: action.payload.priority };
    }
    case "SET_FILTER_COMPLETEDATE":  
      return { ...state, filterCompleteDate: action.payload.completeDate };

    case "SET_SEARCH_QUERY": {
      return { ...state, searchQuery: action.payload.query };
    }
    default:
      return state;
  }
}

export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

   const addTask = useCallback((title, priority = "normal") => {
    dispatch({ type: "ADD_TASK", payload: { title, priority } });
  }, []);

  const editTask = useCallback((id, title, priority) => {
    dispatch({ type: "EDIT_TASK", payload: { id, title, priority } });
  }, []);

  const editCompdate = useCallback((id, completeDate) => {
    dispatch({ type: "EDIT_COMPLET_DATE", payload: { id, completeDate } });
  }, []);

  const deleteTask = useCallback((id) => {
    dispatch({ type: "DELETE_TASK", payload: { id } });
  }, []);

  const toggleTask = useCallback((id) => {
    dispatch({ type: "TOGGLE_TASK", payload: { id } });
  }, []);

  const setFilterStatus = useCallback((status) => {
    dispatch({ type: "SET_FILTER_STATUS", payload: { status } });
  }, []);

  const setFilterDate = useCallback((date) => {
    dispatch({ type: "SET_FILTER_DATE", payload: { date } });
  }, []);

  const setFilterPriority = useCallback((priority) => {
    dispatch({ type: "SET_FILTER_PRIORITY", payload: { priority } });
  }, []);

  const setFilterCompleteDate = useCallback((completeDate) => {
    dispatch({ type: "SET_FILTER_COMPLETEDATE", payload: { completeDate } });
  }, []);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: "SET_SEARCH_QUERY", payload: { query } });
  }, []);


  const value = useMemo(
    () => ({
      state,
      addTask,
      editCompdate,
      editTask,
      deleteTask,
      toggleTask,
      setFilterStatus,
      setFilterDate,
      setSearchQuery,
      setFilterCompleteDate,
      setFilterPriority
    }),
    [state, addTask, editTask, editCompdate,
      deleteTask, toggleTask, setFilterStatus, setFilterDate, setFilterPriority, setFilterCompleteDate, setSearchQuery]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasksContext() {
  const ctx = useContext(TasksContext);
  return ctx;
}
