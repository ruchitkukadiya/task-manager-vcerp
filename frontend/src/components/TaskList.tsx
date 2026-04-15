import type { Task } from "../types/task";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  togglingId: number | null;
  deletingId: number | null;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TaskList = ({
  tasks,
  loading,
  togglingId,
  deletingId,
  onToggle,
  onDelete,
}: TaskListProps) => (
  <div className="task-list-section">
    {loading ? (
      <div className="state-box">
        <p>Loading tasks...</p>
      </div>
    ) : tasks.length === 0 ? (
      <div className="state-box">
        <p>No tasks found</p>
        <p>Try adjusting your filter or add a new task above</p>
      </div>
    ) : (
      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggling={togglingId === task.id}
            deleting={deletingId === task.id}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    )}
  </div>
);
