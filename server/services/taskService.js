const { createDatabase, initialSampleData } = require("../data/database");
const { formatTaskResponse, formatTaskListResponse, formatStudentProfile } = require("../utilities/transforms");
const db = createDatabase(initialSampleData);
const students = [
  {
    id: "student-001",
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
  },
];

const simulateDelay = (minms = 200, maxms = 500) => {
  const delay = Math.floor(Math.random() * (maxms - minms + 1)) + minms;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

const fetchWithTimeout = async (promise, ms = 1000) => {
  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(`Operation timed out after ${ms}ms`));
    }, ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timeoutId);
  }
};
const getTaskById = async (id) => {
  if (!id || typeof id !== "string") {
    throw new Error("Invalid task ID: ID must be a non-empty string.");
  }
  try {
    await simulateDelay(200, 400);
    const task = db.getTask(id);
    if (!task) {
      throw new Error("Task not found");
    }
    return formatTaskResponse(task);
  } catch (error) {
    throw new Error(`getTaskById failed: ${error.message}`);
  }
};

const createTask = async (taskData = {}) => {
  const { title, subject, status = "pending", priority = "medium", dueDate } = taskData;
  if (!title || typeof title !== "string" || title.trim().length < 3) {
    throw new Error("Validation Error: 'title' must be at least 3 characters.");
  }
  if (!subject || typeof subject !== "string") {
    throw new Error("Validation Error: 'subject' is required.");
  }

  const validStatuses = ["pending", "in-progress", "completed"];
  if (!validStatuses.includes(status)) {
    throw new Error(`Validation Error: 'status' must one of this ${validStatuses.join(", ")}.`);
  }

  const validPriorities = ["low", "medium", "high"];
  if (!validPriorities.includes(priority)) {
    throw new Error(`Validation Error: 'priority' must be one of this${validPriorities.join(", ")}.`);
  }

  try {
    await simulateDelay(300, 500);
    const newTask = db.addTask({
      title: title.trim(),
      subject: subject.trim(),
      status,
      priority,
      dueDate: dueDate ?? null,
    });

    return formatTaskResponse(newTask);
  } catch (error) {
    throw new Error(`createTask failed: ${error.message}`);
  }
};
const fetchStudentById = async (studentId) => {
  if (!studentId || typeof studentId !== "string") {
    throw new Error("Invalid student ID provided.");
  }
  await simulateDelay(300, 500);
  const student = students.find((s) => s.id === studentId);
  if (!student) {
    throw new Error(`Student with ID '${studentId}' not found.`);
  }
  return { ...student };
};

const fetchAllTasksAsync = async (filters = {}) => {
  await simulateDelay(300, 500);
  return db.getAllTasks(filters);
};

const fetchStatsAsync = async () => {
  await simulateDelay(300, 500);
  return db.getStats();
};

const getDashboardData = async (studentId) => {
  if (!studentId) {
    throw new Error("Validation Error: 'studentId' is required.");
  }
  try {
    const [rawStudent, rawTasks, stats] = await Promise.all([
      fetchStudentById(studentId),
      fetchAllTasksAsync(),
      fetchStatsAsync(),
    ]);
    return {
      student: formatStudentProfile(rawStudent, rawTasks),
      tasks: formatTaskListResponse(rawTasks),
      stats,
    };
  } catch (error) {
    throw new Error(`getDashboardData failed: ${error.message}`);
  }
};

module.exports = {
  getTaskById,
  createTask,
  getDashboardData,
  fetchWithTimeout,
};
