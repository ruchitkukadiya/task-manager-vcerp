import type { Request, Response } from "express";
import { getAllTasks, addTask, toggleTaskStatus, deleteTask } from "../models/tasks.ts";

interface CreateTaskRequest extends Request {
  body: {
    name: string;
  };
}

export const getTasks = (req: Request, res: Response) => {
  const tasks = getAllTasks();
  res.json(tasks);
};

export const createTask = (req: CreateTaskRequest, res: Response) => {
  const { name } = req.body;

  if (!name || name.trim() === "") {
    return res.status(400).json({ error: "Task name is required" });
  }

  const newTask = addTask(name);
  res.status(201).json(newTask);
};

export const updateTask = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const updatedTask = toggleTaskStatus(id);

  if (!updatedTask) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(updatedTask);
};

export const removeTask = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const deletedTask = deleteTask(id);

  if (!deletedTask) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json({ message: "Task deleted successfully", task: deletedTask });
};