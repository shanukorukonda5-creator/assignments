const mongoose = require("mongoose");
const Task = require("../models/Task");
const Subject = require("../models/Subject");

// @desc    Get all tasks with filtering, text search, date range, populate & pagination
// @route   GET /api/tasks?search=api&subject=Backend&startDate=2026-12-01&endDate=2026-12-31
const getTasks = async (req, res, next) => {
  try {
    const {
      status,
      priority,
      subject,
      subjectId,
      search,
      startDate,
      endDate,
      sort,
      sortBy,
      order,
    } = req.query;

    // 1. Base user-scoped filter
    const filter = { userId: req.user.id };

    if (status) filter.status = status.toLowerCase();
    if (priority) filter.priority = priority.toLowerCase();
    if (subject) filter.subject = new RegExp(`^${subject.trim()}$`, "i");
    if (subjectId && mongoose.Types.ObjectId.isValid(subjectId)) {
      filter.subjectId = subjectId;
    }

    // 2. Text search across title, subject, and description
    if (search && search.trim()) {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(escapedSearch, "i");
      filter.$or = [
        { title: searchRegex },
        { subject: searchRegex },
        { description: searchRegex },
      ];
    }

    // 3. Date range filtering on dueDate
    if (startDate || endDate) {
      filter.dueDate = {};
      if (startDate && !Number.isNaN(Date.parse(startDate))) {
        filter.dueDate.$gte = new Date(startDate);
      }
      if (endDate && !Number.isNaN(Date.parse(endDate))) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.dueDate.$lte = end;
      }
      if (Object.keys(filter.dueDate).length === 0) {
        delete filter.dueDate;
      }
    }

    // 4. Sort options
    const sortField = sortBy || (sort ? "dueDate" : "createdAt");
    const sortDirection = (sort || order || "desc").toLowerCase() === "asc" ? 1 : -1;
    const sortOptions = { [sortField]: sortDirection };

    // 5. Pagination
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .populate("subjectId", "name description color")
        .sort(sortOptions)
        .skip(skip)
        .limit(limit),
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

// @desc    Get single task by ID with populated subject details
// @route   GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID format" });
    }

    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id }).populate(
      "subjectId",
      "name description color"
    );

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

// @desc    Create a new task (automatically links subjectId if matching Subject exists)
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const {
      title,
      subject,
      subjectId = null,
      description = "",
      status = "pending",
      priority = "medium",
      dueDate = null,
    } = req.body;

    // Auto-resolve subjectId if user created a matching Subject document
    let resolvedSubjectId = mongoose.Types.ObjectId.isValid(subjectId) ? subjectId : null;
    if (!resolvedSubjectId && subject) {
      const matchingSubject = await Subject.findOne({
        userId: req.user.id,
        name: new RegExp(`^${subject.trim()}$`, "i"),
      });
      if (matchingSubject) {
        resolvedSubjectId = matchingSubject._id;
      }
    }

    const created = await Task.create({
      userId: req.user.id,
      subjectId: resolvedSubjectId,
      subject: subject.trim(),
      title: title.trim(),
      description: description.trim(),
      status: status.toLowerCase(),
      priority: priority.toLowerCase(),
      dueDate,
    });

    const populatedTask = await created.populate("subjectId", "name description color");

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: populatedTask,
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
    ).populate("subjectId", "name description color");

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
