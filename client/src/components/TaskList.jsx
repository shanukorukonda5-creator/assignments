import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import EditTaskForm from "./EditTaskForm";
import EmptyState from "./EmptyState";

function TaskList() {
  const { filteredTasks, editingTaskId, setEditingTaskId, updateTask } = useTasks();

  if (!filteredTasks || filteredTasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="task-list">
      {filteredTasks.map((task) =>
        editingTaskId === task.id ? (
          <EditTaskForm
            key={task.id}
            task={task}
            onSave={updateTask}
            onCancel={() => setEditingTaskId(null)}
          />
        ) : (
          <TaskCard key={task.id} task={task} />
        )
      )}
    </div>
  );
}

export default TaskList;
