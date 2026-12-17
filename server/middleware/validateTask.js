const VALID_STATUSES = ["pending", "in-progress", "completed"];
const VALID_PRIORITIES = ["low", "medium", "high"];

const validateCreateTask = (req, res, next) => {
  const { title, subject, status, priority, dueDate } = req.body;
  const errors = [];

  if (!title || typeof title !== "string" || title.trim().length < 2) {
    errors.push("Title is required and must be at least 2 characters.");
  }

  if (!subject || typeof subject !== "string" || !subject.trim()) {
    errors.push("Subject is required.");
  }

  if (status && !VALID_STATUSES.includes(status.toLowerCase())) {
    errors.push(`Status must be one of: ${VALID_STATUSES.join(", ")}.`);
  }

  if (priority && !VALID_PRIORITIES.includes(priority.toLowerCase())) {
    errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(", ")}.`);
  }

  if (dueDate && Number.isNaN(Date.parse(dueDate))) {
    errors.push("dueDate must be a valid date string (e.g., YYYY-MM-DD).");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

const validateUpdateTask = (req, res, next) => {
  const { title, subject, status, priority, dueDate } = req.body;
  const errors = [];

  if (title !== undefined && (typeof title !== "string" || title.trim().length < 2)) {
    errors.push("Title must be at least 2 characters.");
  }

  if (subject !== undefined && (typeof subject !== "string" || !subject.trim())) {
    errors.push("Subject cannot be empty.");
  }

  if (status !== undefined && !VALID_STATUSES.includes(status.toLowerCase())) {
    errors.push(`Status must be one of: ${VALID_STATUSES.join(", ")}.`);
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority.toLowerCase())) {
    errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(", ")}.`);
  }

  if (dueDate !== undefined && dueDate !== null && Number.isNaN(Date.parse(dueDate))) {
    errors.push("dueDate must be a valid date string (e.g., YYYY-MM-DD).");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

module.exports = {
  validateCreateTask,
  validateUpdateTask,
};
