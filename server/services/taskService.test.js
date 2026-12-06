const service = require("./taskService");

const runTests = async () => {
  try {
    const task = await service.getTaskById("task-001");
    console.log("Fetched Task:", task);
  } catch (err) {
    console.error(err.message);
  }
  try {
    await service.getTaskById("task-999");
  } catch (err) {
    console.log("Caught Expected Error:", err.message);
  }
  try {
    const created = await service.createTask({
      title: "Master Async/Await",
      subject: "JavaScript",
      priority: "high",
      dueDate: "2026-12-15",
    });
    console.log("Created Task:", created);
  } catch (err) {
    console.error(err.message);
  }
  const startTime = Date.now();
  try {
    const dashboard = await service.getDashboardData("student-001");
    const elapsed = Date.now() - startTime;
    console.log(`Completed in ${elapsed}ms (Expected ~300-500ms, not ~1500ms)`);
    console.log("Dashboard Data:", JSON.stringify(dashboard, null, 2));
  } catch (err) {
    console.error(err.message);
  }
  try {
    await service.fetchWithTimeout(service.getTaskById("task-001"), 50);
  } catch (err) {
    console.log("Caught Expected Timeout:", err.message);
  }
};
runTests();
