const { createDatabase, initialSampleData } = require("./database");
const { formatTaskListResponse, groupTasksBy } = require("../utilities/transforms");
const db = createDatabase(initialSampleData);

const created = db.addTask({
  title: "Learn Arrays",
  subject: "JavaScript",
  priority: "high",
  dueDate: "2026-12-09",
});
console.log(created);

const filteredSorted = db.getAllTasks({
  status: "pending",
  sortBy: "priority",
  order: "desc",
});
console.log(filteredSorted);

const updated = db.updateTask("task-001", { status: "completed" });
console.log("Updated:", updated);
console.log("Original sampleData untouched:", initialSampleData[0].status);

console.log(formatTaskListResponse(db.getAllTasks({ limit: 2 })));
console.log("Grouped by Subject:", groupTasksBy(db.getAllTasks(), "subject"));

console.log(db.getStats());
