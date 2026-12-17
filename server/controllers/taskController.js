const { createDatabase, initialSampleData } = require("../data/database");

// Initialize shared in-memory database instance
const db = createDatabase(initialSampleData);

// @desc    Get all tasks with optional filtering (status, priority) & sorting (date)
// @route   GET /api/tasks?status=pending&priority=high&sort=asc
const getTasks = (req, res, next) => {
  try {
    const { status, priority, sort, sortBy } = req.query;

    // Support ?sort=asc|desc (defaults to sorting by dueDate) or ?sortBy=dueDate&order=desc
    const resolvedSortBy = sortBy || (sort ? "dueDate" : undefined);
    const resolvedOrder = sort || req.query.order || "asc";

    const tasks = db.getAllTasks({
      status: status?.toLowerCase(),
      priority: priority?.toLowerCase(),
      sortBy: resolvedSortBy,
      order: resolvedOrder,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
const getTaskById = (req, res, next) => {
  try {
    const task = db.getTask(req.params.id);

    if (!task) {
      const error = new Error(`Task with ID '${req.params.id}' not found`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = (req, res, next) => {
  try {
    const { title, subject, status = "pending", priority = "medium", dueDate = null } = req.body;

    const newTask = db.addTask({
      title: title.trim(),
      subject: subject.trim(),
      status: status.toLowerCase(),
      priority: priority.toLowerCase(),
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: newTask,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id  &  PATCH /api/tasks/:id
const updateTask = (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.title) updates.title = updates.title.trim();
    if (updates.subject) updates.subject = updates.subject.trim();
    if (updates.status) updates.status = updates.status.toLowerCase();
    if (updates.priority) updates.priority = updates.priority.toLowerCase();

    const updatedTask = db.updateTask(req.params.id, updates);

    if (!updatedTask) {
      const error = new Error(`Task with ID '${req.params.id}' not found`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = (req, res, next) => {
  try {
    const deleted = db.deleteTask(req.params.id);

    if (!deleted) {
      const error = new Error(`Task with ID '${req.params.id}' not found`);
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: `Task '${req.params.id}' deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
