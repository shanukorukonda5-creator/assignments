function TaskCard({ task }) {
  const { title, subject, priority, status } = task;

  return (
    <div className="task-card">
      <div className="task-card-info">
        <h3>{title}</h3>
        <span className="task-subject">Subject: {subject}</span>
      </div>

      <div className="task-badges">
        <span className={`badge priority-${priority.toLowerCase()}`}>
          {priority}
        </span>
        <span className="badge status-badge">{status}</span>
      </div>
    </div>
  );
}

export default TaskCard;
