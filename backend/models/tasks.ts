interface Task {
  id: number;
  name: string;
  status: "Pending" | "Completed";
  createdAt: string;
}

let tasks: Task[] = [];
let nextId = 1;

export const getAllTasks = (): Task[] => tasks;

export const addTask = (name: string): Task => {
  const newTask: Task = {
    id: nextId++,
    name: name.trim(),
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return newTask;
};

export const toggleTaskStatus = (id: number): Task | null => {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return null;
  tasks[taskIndex].status =
    tasks[taskIndex].status === "Pending" ? "Completed" : "Pending";
  return tasks[taskIndex];
};

export const deleteTask = (id: number): Task | null => {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return null;
  return tasks.splice(taskIndex, 1)[0];
};