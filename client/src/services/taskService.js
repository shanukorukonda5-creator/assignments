const STORAGE_KEY = "studyai_tasks";

const initialMockTasks = [
  {
    id: "task-001",
    title: "Master React Custom Hooks & useFetch",
    subject: "React",
    priority: "high",
    status: "in-progress",
    description: "Build reusable data-fetching hooks with loading and error states.",
  },
  {
    id: "task-002",
    title: "Review JavaScript Array Methods",
    subject: "JavaScript",
    priority: "medium",
    status: "completed",
    description: "Practice map, filter, reduce, and immutable state updates.",
  },
  {
    id: "task-003",
    title: "Optimize Rendering with React.memo",
    subject: "Performance",
    priority: "low",
    status: "pending",
    description: "Prevent unnecessary re-renders on task cards.",
  },
];

// Helper to simulate network latency
const simulateNetwork = (ms = 1000) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const readStore = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialMockTasks));
    return [...initialMockTasks];
  }
  return JSON.parse(raw);
};

const writeStore = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const getTasks = async () => {
  await simulateNetwork(2000);
  return readStore();
};

export const getTaskById = async (id) => {
  await simulateNetwork(1000);
  const tasks = readStore();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error(`Task with ID "${id}" was not found.`);
  }
  return task;
};

export const createTask = async (data) => {
  await simulateNetwork(1000);
  if (!data?.title?.trim()) {
    throw new Error("Task title is required.");
  }
  const tasks = readStore();
  const newTask = {
    id: `task-${Date.now()}`,
    title: data.title.trim(),
    subject: data.subject?.trim() || "General",
    priority: data.priority || "medium",
    status: "pending",
    description: data.description || "",
  };
  writeStore([newTask, ...tasks]);
  return newTask;
};

export const updateTask = async (id, updates) => {
  await simulateNetwork(200);
  const tasks = readStore();
  let updated = null;

  const nextTasks = tasks.map((task) => {
    if (task.id !== id) return task;
    updated = { ...task, ...updates };
    return updated;
  });

  if (!updated) {
    throw new Error(`Task "${id}" not found.`);
  }

  writeStore(nextTasks);
  return updated;
};

export const deleteTask = async (id) => {
  await simulateNetwork(250);
  const tasks = readStore();
  const filtered = tasks.filter((task) => task.id !== id);
  writeStore(filtered);
  return true;
};
