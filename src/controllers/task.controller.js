const taskService = require('../services/task.service');
const ApiResponse = require('../utils/apiResponse');

/**
 * Task Controller
 * Handles HTTP requests and responses
 * Delegates business logic to the service layer
 */

class TaskController {
  /**
   * @route   POST /api/v1/tasks
   * @desc    Create a new task
   * @access  Public
   */
  async createTask(req, res, next) {
    try {
      const task = await taskService.createTask(req.body);
      
      return ApiResponse.success(
        res,
        201,
        'Task created successfully',
        task
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * @route   GET /api/v1/tasks
   * @desc    Get all tasks with pagination, filtering, and search
   * @access  Public
   */
  async getAllTasks(req, res, next) {
    try {
      const options = {
        page: req.query.page,
        limit: req.query.limit,
        status: req.query.status,
        priority: req.query.priority,
        search: req.query.search,
        sortBy: req.query.sortBy,
        order: req.query.order,
      };

      const result = await taskService.getAllTasks(options);
      
      const meta = ApiResponse.paginationMeta(
        result.page,
        result.limit,
        result.total
      );

      return ApiResponse.success(
        res,
        200,
        'Tasks retrieved successfully',
        result.tasks,
        meta
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * @route   GET /api/v1/tasks/:id
   * @desc    Get single task by ID
   * @access  Public
   */
  async getTaskById(req, res, next) {
    try {
      const task = await taskService.getTaskById(req.params.id);
      
      if (!task) {
        return ApiResponse.notFound(res, 'Task');
      }

      return ApiResponse.success(
        res,
        200,
        'Task retrieved successfully',
        task
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * @route   PUT /api/v1/tasks/:id
   * @desc    Update task by ID
   * @access  Public
   */
  async updateTask(req, res, next) {
    try {
      const task = await taskService.updateTask(req.params.id, req.body);
      
      if (!task) {
        return ApiResponse.notFound(res, 'Task');
      }

      return ApiResponse.success(
        res,
        200,
        'Task updated successfully',
        task
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * @route   DELETE /api/v1/tasks/:id
   * @desc    Delete task by ID
   * @access  Public
   */
  async deleteTask(req, res, next) {
    try {
      const task = await taskService.deleteTask(req.params.id);
      
      if (!task) {
        return ApiResponse.notFound(res, 'Task');
      }

      return ApiResponse.success(
        res,
        200,
        'Task deleted successfully',
        { id: task._id }
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * @route   GET /api/v1/tasks/stats
   * @desc    Get task statistics
   * @access  Public
   */
  async getTaskStats(req, res, next) {
    try {
      const stats = await taskService.getTaskStats();
      
      return ApiResponse.success(
        res,
        200,
        'Task statistics retrieved successfully',
        stats
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * @route   GET /api/v1/tasks/search
   * @desc    Search tasks by text
   * @access  Public
   */
  async searchTasks(req, res, next) {
    try {
      const { q } = req.query;
      
      if (!q) {
        return ApiResponse.error(res, 400, 'Search query is required');
      }

      const tasks = await taskService.searchTasks(q);
      
      return ApiResponse.success(
        res,
        200,
        'Search completed successfully',
        tasks
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TaskController();
