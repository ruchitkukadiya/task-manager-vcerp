import type { Task } from "../types/task";

const API = "http://localhost:5000/tasks";

const parseResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Server error");
  }
  return response.json();
};

export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(API);
  return parseResponse<Task[]>(response);
};

export const addTask = async (name: string): Promise<Task> => {
  const response = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  return parseResponse<Task>(response);
};

export const toggleTaskStatus = async (id: number): Promise<Task> => {
  const response = await fetch(`${API}/${id}`, {
    method: "PUT",
  });

  return parseResponse<Task>(response);
};

export const deleteTask = async (id: number): Promise<void> => {
  const response = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Server error");
  }
};
