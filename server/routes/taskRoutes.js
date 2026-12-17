const express = require("express");
const router = express.Router();
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const {
  validateCreateTask,
  validateUpdateTask,
} = require("../middleware/validateTask");
const { protect } = require("../middleware/auth");

// Require valid JWT for all task routes
router.use(protect);

router.route("/")
  .get(getTasks)
  .post(validateCreateTask, createTask);

router.route("/:id")
  .get(getTaskById)
  .put(validateUpdateTask, updateTask)
  .patch(validateUpdateTask, updateTask)
  .delete(deleteTask);

module.exports = router;
