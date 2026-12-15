import { useTasks } from "../context/TaskContext";

function StatsBar() {
  const context = useTasks();
  // Safely grab the full task list regardless of whether it's named tasks or allTasks
  const taskList = context.tasks || context.allTasks || context.filteredTasks || [];

  const total = taskList.length;
  const pending = taskList.filter((t) => t.status === "pending").length;
  const inProgress = taskList.filter((t) => t.status === "in-progress").length;
  const completed = taskList.filter((t) => t.status === "completed").length;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-item stat-pending">
        <span className="stat-value">{pending}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-item stat-progress">
        <span className="stat-value">{inProgress}</span>
        <span className="stat-label">In-Progress</span>
      </div>
      <div className="stat-item stat-completed">
        <span className="stat-value">{completed}</span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
}

export default StatsBar;
