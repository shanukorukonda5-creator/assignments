const { createDatabase, initialSampleData } = require("../data/database");

const db = createDatabase(initialSampleData);

// @desc    Get all tasks belonging to authenticated user
// @route   GET /api/tasks
const getTasks = (req, res, next) => {
  try {
    const { status, priority, sort, sortBy } = req.query;
    const resolvedSortBy = sortBy || (sort ? "dueDate" : undefined);
    const resolvedOrder = sort || req.query.order || "asc";

    const tasks = db.getAllTasks({
      userId: req.user.id,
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

// @desc    Get single task by ID (must belong to authenticated user)
// @route   GET /api/tasks/:id
const getTaskById = (req, res, next) => {
  try {
    const task = db.getTask(req.params.id);

    if (!task || task.userId !== req.user.id) {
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

// @desc    Create a new task attached to req.user.id
// @route   POST /api/tasks
const createTask = (req, res, next) => {
  try {
    const { title, subject, status = "pending", priority = "medium", dueDate = null } = req.body;

    const newTask = db.addTask({
      userId: req.user.id,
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

// @desc    Update task (only if owned by authenticated user)
// @route   PUT /api/tasks/:id  &  PATCH /api/tasks/:id
const updateTask = (req, res, next) => {
  try {
    const existingTask = db.getTask(req.params.id);

    if (!existingTask || existingTask.userId !== req.user.id) {
      const error = new Error(`Task with ID '${req.params.id}' not found`);
      error.statusCode = 404;
      return next(error);
    }

    const updates = { ...req.body };
    if (updates.title) updates.title = updates.title.trim();
    if (updates.subject) updates.subject = updates.subject.trim();
    if (updates.status) updates.status = updates.status.toLowerCase();
    if (updates.priority) updates.priority = updates.priority.toLowerCase();

    const updatedTask = db.updateTask(req.params.id, updates);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task (only if owned by authenticated user)
// @route   DELETE /api/tasks/:id
const deleteTask = (req, res, next) => {
  try {
    const existingTask = db.getTask(req.params.id);

    if (!existingTask || existingTask.userId !== req.user.id) {
      const error = new Error(`Task with ID '${req.params.id}' not found`);
      error.statusCode = 404;
      return next(error);
    }

    db.deleteTask(req.params.id);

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
