import { useParams, useNavigate, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { getTaskById } from "../services/taskService";
import { useTasks } from "../context/TaskContext";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleTaskStatus, deleteTask } = useTasks();

  const {
    data: task,
    loading,
    error,
    refetch,
  } = useFetch(() => getTaskById(id), [id]);

  if (loading) {
    return <LoadingSpinner message="Loading task details..." />;
  }

  if (error || !task) {
    return (
      <div className="page-card">
        <ErrorMessage message={error || "Task not found"} onRetry={refetch} />
        <Link
          to="/dashboard"
          className="btn-primary"
          style={{ display: "inline-block", marginTop: "14px", textDecoration: "none" }}
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const handleToggle = async () => {
    await toggleTaskStatus(task.id);
    refetch();
  };

  const handleDelete = async () => {
    await deleteTask(task.id);
    navigate("/dashboard");
  };

  return (
    <div className="page-card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <Link to="/dashboard" className="btn-sm" style={{ textDecoration: "none" }}>
          ← Back to Dashboard
        </Link>
        <div className="task-badges">
          <span className={`badge priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span className="badge status-badge">{task.status}</span>
        </div>
      </div>

      <h2 style={{ marginBottom: "8px" }}>{task.title}</h2>
      <p style={{ color: "#64748b", marginBottom: "16px" }}>
        Subject: <strong>{task.subject}</strong>
      </p>
      <p style={{ marginBottom: "24px" }}>
        {task.description || "No additional notes provided for this task."}
      </p>

      <div className="task-actions">
        <button type="button" className="btn-primary" onClick={handleToggle}>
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
