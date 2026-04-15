export type TaskStatus = "Pending" | "Completed";
export type FilterOption = "All" | TaskStatus;

export interface Task {
  id: number;
  name: string;
  status: TaskStatus;
}
