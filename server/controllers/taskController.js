const mongoose = require("mongoose");
const Task = require("../models/Task");

// @desc    Get all tasks for authenticated user with filtering, sorting & pagination
// @route   GET /api/tasks?status=pending&priority=high&sort=asc&page=1&limit=10
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, subject, sort, sortBy, order } = req.query;

    // 1. Build user-scoped query filter
    const filter = { userId: req.user.id };
    if (status) filter.status = status.toLowerCase();
    if (priority) filter.priority = priority.toLowerCase();
    if (subject) filter.subject = new RegExp(`^${subject.trim()}$`, "i");

    // 2. Build sort object
    const sortField = sortBy || (sort ? "dueDate" : "createdAt");
    const sortDirection = (sort || order || "desc").toLowerCase() === "asc" ? 1 : -1;
    const sortOptions = { [sortField]: sortDirection };

    // 3. Pagination parameters
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    // 4. Execute paginated query and total count in parallel
    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortOptions).skip(skip).limit(limit),
      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: tasks.length,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1,
      },
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID format" });
    }

    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID '${req.params.id}' not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task in MongoDB
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const {
      title,
      subject,
      description = "",
      status = "pending",
      priority = "medium",
      dueDate = null,
    } = req.body;

    const task = await Task.create({
      userId: req.user.id,
      title: title.trim(),
      subject: subject.trim(),
      description: description.trim(),
      status: status.toLowerCase(),
      priority: priority.toLowerCase(),
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    next(error);
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id  &  PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID format" });
    }

    const { _id, userId, ...updates } = req.body;
    if (updates.title) updates.title = updates.title.trim();
    if (updates.subject) updates.subject = updates.subject.trim();
    if (updates.status) updates.status = updates.status.toLowerCase();
    if (updates.priority) updates.priority = updates.priority.toLowerCase();

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID '${req.params.id}' not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID format" });
    }

    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID '${req.params.id}' not found`,
      });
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
