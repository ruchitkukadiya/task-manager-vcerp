import { useState, type KeyboardEvent } from "react";
import { AddTask } from "../components/AddTask";
import { FilterTabs } from "../components/FilterTabs";
import { TaskList } from "../components/TaskList";
import { useTasks } from "../hooks/useTasks";
import type { FilterOption } from "../types/task";
import { getFilterFromSearch, persistFilterToUrl } from "../utils/helpers";

const initialFilter = getFilterFromSearch(window.location.search);

const countsFromTasks = (tasks: { status: FilterOption }[]) => ({
  All: tasks.length,
  Pending: tasks.filter((task) => task.status === "Pending").length,
  Completed: tasks.filter((task) => task.status === "Completed").length,
});

const Home = () => {
  const [filter, setFilter] = useState<FilterOption>(initialFilter);
  const [taskName, setTaskName] = useState("");
  const [inputError, setInputError] = useState("");
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  const { tasks, loading, error, setError, addTask, toggleStatus, deleteTask } = useTasks();

  const handleError = (message: string) => {
    setActionError(message);
  };

  const handleFilterChange = (newFilter: FilterOption) => {
    setFilter(newFilter);
    persistFilterToUrl(newFilter);
  };

  const handleAddTask = async () => {
    if (!taskName.trim()) {
      setInputError("Please enter a task name.");
      return;
    }

    setInputError("");
    setActionError("");

    try {
      await addTask(taskName);
      setTaskName("");
    } catch {
      handleError("Failed to add task.");
    }
  };

  const handleToggle = async (id: number) => {
    setTogglingId(id);
    setActionError("");

    try {
      await toggleStatus(id);
    } catch {
      handleError("Failed to update task.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    setActionError("");

    try {
      await deleteTask(id);
    } catch {
      handleError("Failed to delete task.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredTasks = tasks.filter((task) => (filter === "All" ? true : task.status === filter));
  const counts = countsFromTasks(tasks);
  const displayError = error || actionError;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div>
            <h1 className="header-title">Task Manager</h1>
          </div>
        </header>

        {displayError && (
          <div className="error-banner">
            <span>{displayError}</span>
            <button className="error-close" onClick={() => { setError(""); setActionError(""); }}>
              
            </button>
          </div>
        )}

        <AddTask
          taskName={taskName}
          inputError={inputError}
          onChange={(value) => {
            setTaskName(value);
            if (inputError) setInputError("");
          }}
          onSubmit={handleAddTask}
          onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
            if (event.key === "Enter") {
              handleAddTask();
            }
          }}
        />

        <FilterTabs currentFilter={filter} counts={counts} onChange={handleFilterChange} />

        <TaskList
          tasks={filteredTasks}
          loading={loading}
          togglingId={togglingId}
          deletingId={deletingId}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Home;
