const { createTaskIdGenerator } = require("../utilities/taskUtilities");
const initialSampleData = Object.freeze([
  Object.freeze({
    id: "task-001",
    title: "Master Array Methods",
    subject: "JavaScript",
    status: "pending",
    priority: "high",
    dueDate: "2026-12-10",
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z",
  }),
  Object.freeze({
    id: "task-002",
    title: "Build React Components",
    subject: "React",
    status: "completed",
    priority: "medium",
    dueDate: "2026-12-08",
    createdAt: "2026-12-01T11:00:00.000Z",
    updatedAt: "2026-12-03T14:30:00.000Z",
  }),
  Object.freeze({
    id: "task-003",
    title: "Setup Node Express Server",
    subject: "Node.js",
    status: "in-progress",
    priority: "high",
    dueDate: "2026-12-12",
    createdAt: "2026-12-02T09:00:00.000Z",
    updatedAt: "2026-12-02T09:00:00.000Z",
  }),
]);

const createDatabase = (seedData = initialSampleData) => {
  let tasks = seedData.map((item) => ({ ...item }));

  const generateId = createTaskIdGenerator(tasks.length);

  const addTask = ({
    title,
    subject = "General",
    status = "pending",
    priority = "medium",
    dueDate = null,
  } = {}) => {
    if (!title) {
      throw new Error("Task 'title' is required.");
    }

    const timestamp = new Date().toISOString();
    const newTask = {
      id: generateId(),
      title,
      subject,
      status,
      priority,
      dueDate,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    tasks = [...tasks, newTask];
    return { ...newTask };
  };
  
  const getTask = (id) => {
    const found = tasks.find((task) => task?.id === id);
    return found ? { ...found } : null;
  };

  const updateTask = (id, updates = {}) => {
    let updatedTask = null;

    const { id: _ignoredId, createdAt: _ignoredCreated, ...safeUpdates } = updates;

    tasks = tasks.map((task) => {
      if (task?.id !== id) return task;

      updatedTask = {
        ...task,
        ...safeUpdates,
        updatedAt: new Date().toISOString(),
      };
      return updatedTask;
    });

    return updatedTask ? { ...updatedTask } : null;
  };
  
  const deleteTask = (id) => {
    const exists = tasks.some((task) => task?.id === id);
    if (!exists) return false;

    tasks = tasks.filter((task) => task?.id !== id);
    return true;
  };
  
  const getAllTasks = ({
    status,
    priority,
    subject,
    sortBy,
    order = "asc",
    limit,
  } = {}) => {
    const priorityRank = { low: 1, medium: 2, high: 3 };
    const direction = order?.toLowerCase() === "desc" ? -1 : 1;

    return tasks
      .filter((task) => (status ? task?.status === status : true))
      .filter((task) => (priority ? task?.priority === priority : true))
      .filter((task) =>
        subject ? task?.subject?.toLowerCase() === subject.toLowerCase() : true
      )
      .sort((a, b) => {
        if (!sortBy) return 0;
        if (sortBy === "priority") {
          return ((priorityRank[a?.priority] ?? 0) - (priorityRank[b?.priority] ?? 0)) * direction;
        }
        if (sortBy === "dueDate") {
          return (new Date(a?.dueDate) - new Date(b?.dueDate)) * direction;
        }
        return String(a?.[sortBy] ?? "").localeCompare(String(b?.[sortBy] ?? "")) * direction;
      })
      .slice(0, typeof limit === "number" && limit > 0 ? limit : tasks.length)
      .map((task) => ({ ...task })); // Return copies to prevent external mutation
  };

  
  const getStats = () => {
    const summary = tasks.reduce(
      (acc, { status = "unknown", priority = "unknown", subject = "General" }) => {
        acc.total += 1;
        acc.byStatus[status] = (acc.byStatus[status] ?? 0) + 1;
        acc.byPriority[priority] = (acc.byPriority[priority] ?? 0) + 1;
        acc.bySubject[subject] = (acc.bySubject[subject] ?? 0) + 1;
        return acc;
      },
      { total: 0, byStatus: {}, byPriority: {}, bySubject: {} }
    );

    const completedCount = summary.byStatus?.completed ?? 0;
    const completionRate =
      summary.total > 0 ? Number(((completedCount / summary.total) * 100).toFixed(2)) : 0;

    
    const mostActiveSubject =
      Object.entries(summary.bySubject).reduce(
        (top, [subject, count]) => (count > top.count ? { subject, count } : top),
        { subject: null, count: 0 }
      ).subject;

    return {
      totalTasks: summary.total,
      tasksPerStatus: summary.byStatus,
      tasksPerPriority: summary.byPriority,
      averageCompletionRate: `${completionRate}%`,
      mostActiveSubject,
    };
  };

  return {
    addTask,
    getTask,
    updateTask,
    deleteTask,
    getAllTasks,
    getStats,
  };
};

module.exports = {
  initialSampleData,
  createDatabase,
};
