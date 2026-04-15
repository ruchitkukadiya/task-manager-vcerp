import type { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  toggling: boolean;
  deleting: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TaskItem = ({ task, toggling, deleting, onToggle, onDelete }: TaskItemProps) => (
  <div
    className={`task-item ${task.status === "Completed" ? "completed" : ""} ${deleting ? "removing" : ""}`}
  >
    <div className="task-left">
      <button
        className={`check-btn ${task.status === "Completed" ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        disabled={toggling}
      >
        {task.status === "Completed" ? "✓" : ""}
      </button>
      <div className="task-info">
        <span className="task-name">{task.name}</span>
        <span className={`task-badge ${task.status === "Pending" ? "badge-pending" : "badge-completed"}`}>
          {task.status}
        </span>
      </div>
    </div>

    <div className="task-actions">
      <button className="toggle-btn" onClick={() => onToggle(task.id)} disabled={toggling}>
        {task.status === "Pending" ? "Complete" : "Undo"}
      </button>
      <button className="delete-btn" onClick={() => onDelete(task.id)} disabled={deleting}>
        ×
      </button>
    </div>
  </div>
);
