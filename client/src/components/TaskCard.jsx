function TaskCard({ task, onEdit, onDelete, onToggleStatus }) {
  const { id, title, subject, priority, status } = task;
  const isCompleted = status === "completed";

  return (
    <div className={`task-card ${isCompleted ? "is-completed" : ""}`}>
      <div className="task-card-info">
        <h3>{title}</h3>
        <span className="task-subject">Subject: {subject}</span>
      </div>

      <div className="task-right">
        <div className="task-badges">
          <span className={`badge priority-${priority.toLowerCase()}`}>
            {priority}
          </span>
          <span className="badge status-badge">{status}</span>
        </div>

        <div className="task-actions">
          <button
            type="button"
            className="btn-sm"
            onClick={() => onToggleStatus(id)}
          >
            {isCompleted ? "Undo" : "Done"}
          </button>
          <button
            type="button"
            className="btn-sm"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-sm btn-delete"
            onClick={() => onDelete(id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
