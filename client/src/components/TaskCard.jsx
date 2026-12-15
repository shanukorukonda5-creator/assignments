import { memo } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

const TaskCard = memo(function TaskCard({ task }) {
  const { setEditingTaskId, deleteTask, toggleTaskStatus } = useTasks();
  const { id, title, subject, priority, status } = task;
  const isCompleted = status === "completed";

  return (
    <div className={`task-card ${isCompleted ? "is-completed" : ""}`}>
      <div className="task-card-info">
        <h3>
          <Link to={`/tasks/${id}`} className="task-title-link">
            {title}
          </Link>
        </h3>
        <span className="task-subject">Subject: {subject}</span>
      </div>

      <div className="task-right">
        <div className="task-badges">
          <span className={`badge priority-${priority.toLowerCase()}`}>{priority}</span>
          <span className="badge status-badge">{status}</span>
        </div>

        <div className="task-actions">
          <button type="button" className="btn-sm" onClick={() => toggleTaskStatus(id)}>
            {isCompleted ? "Undo" : "Done"}
          </button>
          <button type="button" className="btn-sm" onClick={() => setEditingTaskId(id)}>
            Edit
          </button>
          <button type="button" className="btn-sm btn-delete" onClick={() => deleteTask(id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
});

export default TaskCard;
