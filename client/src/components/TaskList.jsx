import TaskCard from "./TaskCard";
import EditTaskForm from "./EditTaskForm";

function TaskList({
  tasks,
  editingTaskId,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDeleteTask,
  onToggleStatus,
}) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No matching tasks found.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) =>
        editingTaskId === task.id ? (
          <EditTaskForm
            key={task.id}
            task={task}
            onSave={onSaveEdit}
            onCancel={onCancelEdit}
          />
        ) : (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={() => onStartEdit(task.id)}
            onDelete={onDeleteTask}
            onToggleStatus={onToggleStatus}
          />
        )
      )}
    </div>
  );
}

export default TaskList;
