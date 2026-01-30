const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const {
  createTaskValidation,
  updateTaskValidation,
  validateObjectId,
  queryValidation,
  handleValidationErrors,
} = require('../middlewares/validate.middleware');

/**
 * Task Routes
 * Defines all API endpoints for task operations
 */

// Statistics route (must be before /:id to avoid conflict)
router.get(
  '/stats',
  taskController.getTaskStats.bind(taskController)
);

// Search route
router.get(
  '/search',
  taskController.searchTasks.bind(taskController)
);

// Create new task
router.post(
  '/',
  createTaskValidation,
  handleValidationErrors,
  taskController.createTask.bind(taskController)
);

// Get all tasks with pagination and filtering
router.get(
  '/',
  queryValidation,
  handleValidationErrors,
  taskController.getAllTasks.bind(taskController)
);

// Get single task by ID
router.get(
  '/:id',
  validateObjectId,
  handleValidationErrors,
  taskController.getTaskById.bind(taskController)
);

// Update task by ID
router.put(
  '/:id',
  validateObjectId,
  updateTaskValidation,
  handleValidationErrors,
  taskController.updateTask.bind(taskController)
);

// Delete task by ID
router.delete(
  '/:id',
  validateObjectId,
  handleValidationErrors,
  taskController.deleteTask.bind(taskController)
);

module.exports = router;
