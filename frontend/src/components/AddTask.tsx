import { type KeyboardEvent } from "react";

interface AddTaskProps {
  taskName: string;
  inputError: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export const AddTask = ({ taskName, inputError, onChange, onSubmit, onKeyDown }: AddTaskProps) => (
  <div className="add-card">
    <h2 className="section-title">Add Task</h2>
    <div className="add-form">
      <div className="input-wrap">
        <input
          type="text"
          className={`task-input ${inputError ? "input-error" : ""}`}
          value={taskName}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Enter task"
        />
        {inputError && <p className="input-error-msg">{inputError}</p>}
      </div>
      <button className="add-btn" onClick={onSubmit}>
        Add
      </button>
    </div>
  </div>
);
