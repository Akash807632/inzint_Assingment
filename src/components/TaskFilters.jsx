import React, { useState, useEffect } from "react";
import { useTasks } from "../hooks/useTasks";
import { useDebounce } from "../hooks/useDebounce";

function TaskFilters() {
  const { filterStatus, setFilterStatus, setSearchQuery, filterDate, setFilterDate, filterPriority, setFilterPriority } = useTasks();
  const [rawSearch, setRawSearch] = useState("");
  const debouncedSearch = useDebounce(rawSearch, 300);
  const priorities = {
    LOW: "LOW",
    NORMAL: "NORMAL",
    HIGH: "HIGH"
  };
  const prioarry = Object.entries(priorities)

  useEffect(() => {
    setSearchQuery(debouncedSearch);
  }, [debouncedSearch, setSearchQuery]);

  return (
    <div className="filters">
      <div className="status-filters">
        <button
          className={filterStatus === "all" ? "active" : ""}
          onClick={() => setFilterStatus("all")}
        >
          All
        </button>
        <button
          className={filterStatus === "pending" ? "active" : ""}
          onClick={() => setFilterStatus("pending")}
        >
          Pending
        </button>
        <button
          className={filterStatus === "completed" ? "active" : ""}
          onClick={() => setFilterStatus("completed")}
        >
          Completed
        </button>
        <input
          type="date"
          value={filterDate || ""}
          onChange={e => setFilterDate(e.target.value || null)}
        />
        <select
          value={filterPriority || ""}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="">Select Priority</option>

          {prioarry.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <input
        type="text"
        placeholder="Search tasks..."
        value={rawSearch}
        onChange={e => setRawSearch(e.target.value)}
      />
    </div>
  );
}

export default React.memo(TaskFilters);
