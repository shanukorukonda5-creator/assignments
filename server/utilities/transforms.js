const formatTaskResponse = ({
  id,
  title = "Untitled Task",
  subject = "General",
  status = "pending",
  priority = "medium",
  dueDate = null,
  createdAt = null,
  updatedAt = null, 
} = {}) => ({
  id,
  title,
  subject,
  status,
  priority,
  dueDate,
  isCompleted: status === "completed",
  timestamps: {
    createdAt,
    updatedAt,
  },
});

const formatTaskListResponse = (tasks = []) => {
  return tasks.map((task) => formatTaskResponse(task));
};

const groupTasksBy = (tasks = [], key = "subject") =>
  tasks.reduce((grouped, task) => {
    const groupKey = task?.[key] ?? "Uncategorized";
    return {
      ...grouped,
      [groupKey]: [...(grouped[groupKey] ?? []), formatTaskResponse(task)],
    };
  }, {});

const formatStudentProfile = ({ id, name, email, enrolledSubjects = [] } = {}, tasks = []) => {
  const studentTasks = tasks.filter((task) =>
    enrolledSubjects.some((sub) => sub.toLowerCase() === task?.subject?.toLowerCase())
  );

  return {
    id,
    name,
    email,
    subjects: [...enrolledSubjects],
    totalAssignedTasks: studentTasks.length,
    completedTasks: studentTasks.filter(({ status }) => status === "completed").length,
  };
};

module.exports = {
  formatTaskResponse,
  formatTaskListResponse,
  groupTasksBy,
  formatStudentProfile,
};
