import { useEffect, useState } from "react";
import type { Task } from "../types/task";
import * as api from "../services/taskService";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const data = await api.getTasks();
        setTasks(data);
        setError("");
      } catch {
        setError("Failed to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const addTask = async (name: string) => {
    const newTask = await api.addTask(name);
    setTasks((prev) => [...prev, newTask]);
    return newTask;
  };

  const toggleStatus = async (id: number) => {
    const updatedTask = await api.toggleTaskStatus(id);
    setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));
    return updatedTask;
  };

  const deleteTask = async (id: number) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return {
    tasks,
    loading,
    error,
    setError,
    addTask,
    toggleStatus,
    deleteTask,
  };
};
