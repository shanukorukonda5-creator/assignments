import { useParams, useNavigate, Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, toggleTaskStatus, deleteTask } = useTasks();

  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="page-card">
        <h2>Task Not Found</h2>
        <p>No task exists with ID: {id}</p>
        <Link to="/dashboard" className="btn-primary" style={{ display: "inline-block", marginTop: "12px", textDecoration: "none" }}>
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate("/dashboard");
  };

  return (
    <div className="page-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <Link to="/dashboard" className="btn-sm" style={{ textDecoration: "none" }}>
          ← Back to Dashboard
        </Link>
        <div className="task-badges">
          <span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
          <span className="badge status-badge">{task.status}</span>
        </div>
      </div>

      <h2 style={{ marginBottom: "8px" }}>{task.title}</h2>
      <p style={{ color: "#64748b", marginBottom: "16px" }}>Subject: <strong>{task.subject}</strong></p>
      <p style={{ marginBottom: "24px" }}>{task.description || "No additional notes provided for this task."}</p>

      <div className="task-actions">
        <button type="button" className="btn-primary" onClick={() => toggleTaskStatus(task.id)}>
          {task.status === "completed" ? "Mark as Pending" : "Mark as Completed"}
        </button>
        <button type="button" className="btn-sm btn-delete" onClick={handleDelete}>
          Delete Task
        </button>
      </div>
    </div>
  );
}

export default TaskDetail;
