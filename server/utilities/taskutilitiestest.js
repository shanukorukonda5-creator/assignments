const {
  filterTasks,
  sortTasks,
  createTaskIdGenerator,
  taskStats,
  formatTaskForDisplay,
} = require("./taskutilities");

const generateId = createTaskIdGenerator();
console.log(generateId()); 
console.log(generateId()); 


const sampleTasks = [
  {
    id: generateId(), 
    title: "Build Express API",
    subject: "Node.js",
    status: "pending",
    priority: "high",
    dueDate: "2026-12-10",
  },
  {
    id: generateId(), 
    title: "Learn Closures",
    subject: "JavaScript",
    status: "completed",
    priority: "medium",
    dueDate: "2026-12-02",
  },
  {
    id: generateId(), 
    title: "Setup React Router",
    subject: "React",
    status: "pending",
    priority: "medium",
    dueDate: "2026-12-05",
  },
];

const highPriority = filterTasks(sampleTasks, (t) => t.priority === "high");
console.log(highPriority);

const sortedByPriority = sortTasks(sampleTasks, "priority", "desc");
sortedByPriority.forEach((t) => console.log(formatTaskForDisplay(t)));

console.log(taskStats(sampleTasks));

